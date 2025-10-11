// app/api/bookings/route.ts

// ... (as suas importações existentes, como NextResponse, prisma, z, etc.)
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { addMinutes, setHours, setMinutes } from "date-fns";

const bookingSchema = z.object({
  name: z.string().min(3),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().min(9, { message: "O número de telefone é obrigatório." }),
  lessonId: z.string().cuid(),
  slots: z
    .array(
      z.object({
        date: z.string().datetime(),
        time: z.string().regex(/^\d{2}:\d{2}$/),
      })
    )
    .min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = bookingSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Dados inválidos.", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { name, email, phone, lessonId, slots } = validation.data;

    const finalEmail = email === "" ? null : email;

    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      return NextResponse.json(
        { error: "Aula não encontrada." },
        { status: 404 }
      );
    }

    const user = await prisma.user.upsert({
      where: { phone: phone },
      update: { name, email: finalEmail },
      create: { phone, name, email: finalEmail },
    });

    const bookings = await prisma.$transaction(async (tx) => {
      const createdBookings = [];

      for (const slot of slots) {
        const selectedDate = new Date(slot.date);
        const [hour, minute] = slot.time.split(":").map(Number);
        const startTime = setMinutes(setHours(selectedDate, hour), minute);
        const endTime = addMinutes(startTime, lesson.duration);

        const conflictingBooking = await tx.booking.findFirst({
          where: {
            startTime: { lt: endTime },
            endTime: { gt: startTime },
          },
        });

        if (conflictingBooking) {
          throw new Error(
            `O horário ${
              slot.time
            } do dia ${selectedDate.toLocaleDateString()} já está ocupado.`
          );
        }

        // Se não houver conflito, cria o agendamento
        const booking = await tx.booking.create({
          data: {
            startTime,
            endTime,
            userId: user.id,
            lessonId: lesson.id,
          },
        });
        createdBookings.push(booking);
      }

      return createdBookings;
    });

    return NextResponse.json(bookings, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar agendamento em pacote:", error);
    // Se o erro for o que criámos (conflito de horário), envia uma mensagem clara
    if (error instanceof Error && error.message.includes("já está ocupado")) {
      return NextResponse.json({ error: error.message }, { status: 409 }); // 409 Conflict
    }
    return NextResponse.json(
      { error: "Não foi possível criar o agendamento." },
      { status: 500 }
    );
  }
}
