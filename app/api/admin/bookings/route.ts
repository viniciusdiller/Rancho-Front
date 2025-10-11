// app/api/admin/bookings/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { z } from "zod";
import { addMinutes, setHours, setMinutes } from "date-fns";
import { startOfDay, endOfDay } from "date-fns";

// --- FUNÇÃO GET (já existente, sem alterações) ---
// Schema para validar a data recebida no GET
const getSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/),
});

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Acesso não autorizado." },
      { status: 403 }
    ); // <-- O erro vem daqui!
  }

  const { searchParams } = new URL(request.url);
  const dateParam = searchParams.get("date");

  // A validação continua igual...
  const validation = getSchema.safeParse({ date: dateParam });
  if (!validation.success) {
    return NextResponse.json(
      { error: "Parâmetro de data inválido." },
      { status: 400 }
    );
  }

  try {
    // --- ESTA É A PARTE CORRIGIDA ---
    // Em vez de usarmos `new Date()` diretamente, que pode ser ambíguo,
    // usamos funções que definem claramente o início e o fim do dia.
    const selectedDate = new Date(validation.data.date);
    const startDate = startOfDay(selectedDate); // Pega o início do dia (00:00:00) no fuso horário local
    const endDate = endOfDay(selectedDate); // Pega o fim do dia (23:59:59) no fuso horário local

    const bookings = await prisma.booking.findMany({
      where: {
        startTime: {
          gte: startDate, // Maior ou igual ao início do dia
          lte: endDate, // Menor ou igual ao fim do dia
        },
      },
      include: {
        user: true,
        lesson: true,
      },
      orderBy: {
        startTime: "asc",
      },
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Erro ao buscar agendamentos para o painel:", error);
    return NextResponse.json(
      { error: "Não foi possível buscar os agendamentos." },
      { status: 500 }
    );
  }
}

// --- NOVA FUNÇÃO POST (para o admin adicionar agendamentos) ---
const postSchema = z.object({
  name: z.string().min(3),
  email: z.string().email().optional().or(z.literal("")), // Email torna-se opcional
  phone: z.string().min(9, { message: "O número de telefone é obrigatório." }), // Telefone torna-se obrigatório
  lessonId: z.string().cuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Acesso não autorizado." },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const validation = postSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Dados inválidos.", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { name, email, phone, lessonId, date, time } = validation.data;

    // --- CORREÇÃO AQUI ---
    // Se o email for uma string vazia, converte para null.
    const finalEmail = email === "" ? null : email;

    const selectedDate = new Date(date);
    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      return NextResponse.json(
        { error: "Aula não encontrada." },
        { status: 404 }
      );
    }

    const [hour, minute] = time.split(":").map(Number);
    const startTime = setMinutes(setHours(selectedDate, hour), minute);
    const endTime = addMinutes(startTime, lesson.duration);

    const user = await prisma.user.upsert({
      where: { phone: phone },
      update: { name, email: finalEmail },
      create: { phone, name, email: finalEmail },
    });

    const booking = await prisma.booking.create({
      data: { startTime, endTime, userId: user.id, lessonId: lesson.id },
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar agendamento pelo admin:", error);
    return NextResponse.json(
      { error: "Não foi possível criar o agendamento." },
      { status: 500 }
    );
  }
}

// --- NOVA FUNÇÃO DELETE (para o admin remover agendamentos) ---
const deleteSchema = z.object({
  bookingId: z.string().cuid(),
});

export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Acesso não autorizado." },
      { status: 403 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const bookingId = searchParams.get("bookingId");
    const validation = deleteSchema.safeParse({ bookingId });

    if (!validation.success) {
      return NextResponse.json(
        { error: "ID do agendamento inválido." },
        { status: 400 }
      );
    }

    await prisma.booking.delete({
      where: { id: validation.data.bookingId },
    });

    return NextResponse.json(
      { message: "Agendamento removido com sucesso." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro ao remover agendamento:", error);
    return NextResponse.json(
      { error: "Não foi possível remover o agendamento." },
      { status: 500 }
    );
  }
}
