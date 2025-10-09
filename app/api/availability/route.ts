// app/api/availability/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { getDay, setHours, setMinutes, format, isAfter } from "date-fns";

const schema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/),
  lessonId: z.string().cuid(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dateParam = searchParams.get("date");
  const lessonIdParam = searchParams.get("lessonId");

  const validation = schema.safeParse({
    date: dateParam,
    lessonId: lessonIdParam,
  });

  if (!validation.success) {
    return NextResponse.json(
      { error: "Parâmetros inválidos.", details: validation.error.format() },
      { status: 400 }
    );
  }

  const { date: dateString, lessonId } = validation.data;
  const selectedDate = new Date(dateString);

  try {
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
    });
    if (!lesson) {
      return NextResponse.json(
        { error: "Aula não encontrada." },
        { status: 404 }
      );
    }
    const lessonDuration = lesson.duration;

    const dayOfWeek = getDay(selectedDate);

    // --- ALTERAÇÃO PRINCIPAL AQUI ---
    // Em vez de findFirst, usamos findMany para encontrar TODOS os blocos de horário do dia
    const availabilities = await prisma.availability.findMany({
      where: { dayOfWeek },
    });

    if (!availabilities || availabilities.length === 0) {
      return NextResponse.json([]);
    }

    let allTimeSlots: string[] = [];

    // Fazemos um loop por cada bloco de disponibilidade (manhã e tarde)
    for (const availability of availabilities) {
      const { startTime, endTime } = availability;
      const [startHour, startMinute] = startTime.split(":").map(Number);
      const [endHour, endMinute] = endTime.split(":").map(Number);

      const startDate = setMinutes(
        setHours(selectedDate, startHour),
        startMinute
      );
      const endDate = setMinutes(setHours(selectedDate, endHour), endMinute);

      let currentTime = startDate;

      while (currentTime < endDate) {
        if (isAfter(currentTime, new Date())) {
          allTimeSlots.push(format(currentTime, "HH:mm"));
        }
        currentTime.setMinutes(currentTime.getMinutes() + lessonDuration);
      }
    }

    const startOfDay = new Date(selectedDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(selectedDate.setHours(23, 59, 59, 999));

    const bookings = await prisma.booking.findMany({
      where: {
        startTime: {
          gte: startOfDay,
          lt: endOfDay,
        },
      },
    });

    const availableSlots = allTimeSlots.filter((slot) => {
      const [hour, minute] = slot.split(":").map(Number);
      const slotTime = setMinutes(setHours(selectedDate, hour), minute);

      return !bookings.some((booking) => {
        return slotTime >= booking.startTime && slotTime < booking.endTime;
      });
    });

    // Ordena os horários antes de os enviar
    availableSlots.sort();

    return NextResponse.json(availableSlots);
  } catch (error) {
    console.error("Erro ao buscar disponibilidade:", error);
    return NextResponse.json(
      { error: "Não foi possível buscar a disponibilidade." },
      { status: 500 }
    );
  }
}
