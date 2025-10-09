// app/api/bookings/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { addMinutes, setHours, setMinutes } from "date-fns";

// Validação Zod para os dados que chegam do front-end
const bookingSchema = z.object({
  name: z.string().min(3, { message: "O nome é obrigatório." }),
  email: z.string().email({ message: "E-mail inválido." }),
  phone: z.string().optional(),
  lessonId: z.string().cuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Validar os dados recebidos
    const validation = bookingSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Dados inválidos.", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { name, email, phone, lessonId, date, time } = validation.data;
    const selectedDate = new Date(date);

    // 2. Encontrar a aula para obter a duração
    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      return NextResponse.json(
        { error: "Aula não encontrada." },
        { status: 404 }
      );
    }

    // 3. Calcular a data/hora de início e fim do agendamento
    const [hour, minute] = time.split(":").map(Number);
    const startTime = setMinutes(setHours(selectedDate, hour), minute);
    const endTime = addMinutes(startTime, lesson.duration);

    // 4. (CRUCIAL) Verificar novamente se o horário ainda está disponível
    const conflictingBooking = await prisma.booking.findFirst({
      where: {
        startTime: {
          lt: endTime,
        },
        endTime: {
          gt: startTime,
        },
      },
    });

    if (conflictingBooking) {
      return NextResponse.json(
        { error: "Este horário já foi agendado. Por favor, escolha outro." },
        { status: 409 }
      ); // 409 Conflict
    }

    // 5. Encontrar ou criar o usuário que está a agendar
    const user = await prisma.user.upsert({
      where: { email: email },
      update: { name, phone },
      create: { email, name, phone },
    });

    // 6. Criar o agendamento no banco de dados
    const booking = await prisma.booking.create({
      data: {
        startTime,
        endTime,
        userId: user.id,
        lessonId: lesson.id,
      },
    });

    // 7. Retornar sucesso
    return NextResponse.json(booking, { status: 201 }); // 201 Created
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    return NextResponse.json(
      { error: "Não foi possível criar o agendamento." },
      { status: 500 }
    );
  }
}
