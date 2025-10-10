// app/api/aluno/bookings/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);

  // Segurança: só retorna agendamentos se o utilizador estiver logado
  if (!session || !session.user?.id) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const bookings = await prisma.booking.findMany({
      where: {
        userId: session.user.id, // Busca apenas agendamentos do utilizador logado
        startTime: {
          gte: new Date(), // Mostra apenas agendamentos futuros
        },
      },
      include: {
        lesson: true, // Inclui o nome da aula
      },
      orderBy: {
        startTime: "asc", // Ordena do mais próximo para o mais distante
      },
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
