// app/api/availability/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { getDay, setHours, setMinutes, format, isAfter } from "date-fns";

// Zod é uma biblioteca para validar os dados que chegam na API.
// Aqui, garantimos que a API receba uma 'date' e um 'lessonId'.
const schema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/),
  lessonId: z.string().cuid(),
});

export async function GET(request: Request) {
  // Extraímos a URL e os parâmetros de busca
  const { searchParams } = new URL(request.url);
  const dateParam = searchParams.get("date");
  const lessonIdParam = searchParams.get("lessonId");

  // Validamos os parâmetros com o Zod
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
    // 1. Encontrar a duração da aula selecionada
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
    });

    if (!lesson) {
      return NextResponse.json(
        { error: "Aula não encontrada." },
        { status: 404 }
      );
    }
    const lessonDuration = lesson.duration; // ex: 60 (minutos)

    // 2. Encontrar a regra de disponibilidade para o dia da semana
    const dayOfWeek = getDay(selectedDate); // 0 (Dom) a 6 (Sáb)

    // Assumindo que temos apenas um instrutor por enquanto
    const availability = await prisma.availability.findFirst({
      where: { dayOfWeek },
    });

    if (!availability) {
      return NextResponse.json([]); // Se não houver disponibilidade, retorna um array vazio
    }

    // 3. Gerar todos os "slots" de horários possíveis para o dia
    const { startTime, endTime } = availability;
    const [startHour, startMinute] = startTime.split(":").map(Number);
    const [endHour, endMinute] = endTime.split(":").map(Number);

    const startDate = setMinutes(
      setHours(selectedDate, startHour),
      startMinute
    );
    const endDate = setMinutes(setHours(selectedDate, endHour), endMinute);

    const timeSlots = [];
    let currentTime = startDate;

    while (currentTime < endDate) {
      // Adicionamos apenas horários que ainda não passaram
      if (isAfter(currentTime, new Date())) {
        timeSlots.push(format(currentTime, "HH:mm"));
      }
      // Adiciona a duração da aula ao tempo atual para encontrar o próximo slot
      currentTime.setMinutes(currentTime.getMinutes() + lessonDuration);
    }

    // 4. Buscar agendamentos existentes para o dia selecionado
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

    // 5. Filtrar os slots, removendo os que conflitam com agendamentos existentes
    const availableSlots = timeSlots.filter((slot) => {
      const [hour, minute] = slot.split(":").map(Number);
      const slotTime = setMinutes(setHours(selectedDate, hour), minute);

      // Verifica se o slot atual conflita com algum agendamento existente
      return !bookings.some((booking) => {
        return slotTime >= booking.startTime && slotTime < booking.endTime;
      });
    });

    return NextResponse.json(availableSlots);
  } catch (error) {
    console.error("Erro ao buscar disponibilidade:", error);
    return NextResponse.json(
      { error: "Não foi possível buscar a disponibilidade." },
      { status: 500 }
    );
  }
}
