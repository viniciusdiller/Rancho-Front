// app/api/lessons/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // Importamos nossa instância única do Prisma

// Exportamos uma função async chamada GET, que corresponde ao método HTTP GET
export async function GET() {
  try {
    // Usamos o Prisma Client para buscar todos os registros do modelo 'Lesson'
    const lessons = await prisma.lesson.findMany({
      // Opcional: ordenar as aulas por preço, por exemplo
      orderBy: {
        price: "asc",
      },
    });

    // Se a busca for bem-sucedida, retornamos os dados em formato JSON com status 200 (OK)
    return NextResponse.json(lessons);
  } catch (error) {
    // Se ocorrer um erro no servidor, logamos o erro para depuração
    console.error("Erro ao buscar aulas:", error);

    // E retornamos uma resposta de erro com status 500 (Internal Server Error)
    return NextResponse.json(
      { error: "Não foi possível buscar as aulas." },
      { status: 500 }
    );
  }
}
