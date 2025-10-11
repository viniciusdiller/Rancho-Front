// app/api/aluno/bookings/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { z } from "zod";

// A sua função GET existente
export async function GET(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const bookings = await prisma.booking.findMany({
      where: {
        userId: session.user.id,
        startTime: { gte: new Date() },
      },
      include: { lesson: true },
      orderBy: { startTime: "asc" },
    });
    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Erro ao buscar agendamentos do aluno:", error);
    return NextResponse.json(
      { error: "Não foi possível buscar os agendamentos." },
      { status: 500 }
    );
  }
}

// --- NOVA FUNÇÃO DELETE ---
const deleteSchema = z.object({
  bookingId: z.string().cuid(),
});

export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);

  // 1. Verifica se o utilizador está logado
  if (!session || !session.user?.id) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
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

    const bookingToDelete = await prisma.booking.findUnique({
      where: { id: validation.data.bookingId },
    });

    // 2. VERIFICAÇÃO DE SEGURANÇA CRUCIAL:
    // Verifica se o agendamento existe e se pertence ao utilizador que está logado.
    if (!bookingToDelete || bookingToDelete.userId !== session.user.id) {
      return NextResponse.json(
        {
          error:
            "Agendamento não encontrado ou não pertence a este utilizador.",
        },
        { status: 403 }
      );
    }

    // 3. Se tudo estiver correto, apaga o agendamento
    await prisma.booking.delete({
      where: { id: validation.data.bookingId },
    });

    return NextResponse.json(
      { message: "Aula cancelada com sucesso." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro ao cancelar aula:", error);
    return NextResponse.json(
      { error: "Não foi possível cancelar a aula." },
      { status: 500 }
    );
  }
}
