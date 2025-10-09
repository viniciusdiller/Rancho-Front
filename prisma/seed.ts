// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Limpa dados existentes para evitar duplicatas e conflitos
  await prisma.booking.deleteMany({});
  await prisma.availability.deleteMany({});
  await prisma.lesson.deleteMany({});
  await prisma.user.deleteMany({});

  // 1. Criar um instrutor (usuário ADMIN)
  const instructor = await prisma.user.create({
    data: {
      email: "instrutor@ranchoafg.com",
      name: "Carlos Silva",
      role: "ADMIN",
    },
  });

  console.log(`Instrutor criado: ${instructor.name} (ID: ${instructor.id})`);

  // 2. Criar as Aulas
  await prisma.lesson.createMany({
    data: [
      {
        title: "Aula para Iniciantes",
        description:
          "60 minutos de aula focada nos fundamentos da montaria. Perfeito para quem está começando.",
        price: 150,
        duration: 60,
        image: "/beginner-horse-riding-lesson.jpg",
      },
      {
        title: "Aula de Aperfeiçoamento",
        description:
          "90 minutos de técnicas avançadas para cavaleiros experientes. Melhore sua postura e controle.",
        price: 220,
        duration: 90,
        image: "/advanced-horse-riding-lesson.jpg",
      },
      {
        title: "Passeio Guiado",
        description:
          "120 minutos de passeio pela natureza com guia experiente. Uma experiência inesquecível.",
        price: 280,
        duration: 120,
        image: "/guided-horse-trail-ride-in-nature.jpg",
      },
    ],
  });

  console.log("Aulas criadas com sucesso.");

  // 3. Criar a disponibilidade PARA ESSE INSTRUTOR
  await prisma.availability.createMany({
    data: [
      // Terça a Sexta, das 08:00 às 12:00
      {
        dayOfWeek: 2,
        startTime: "08:00",
        endTime: "12:00",
        userId: instructor.id,
      },
      {
        dayOfWeek: 3,
        startTime: "08:00",
        endTime: "12:00",
        userId: instructor.id,
      },
      {
        dayOfWeek: 4,
        startTime: "08:00",
        endTime: "12:00",
        userId: instructor.id,
      },
      {
        dayOfWeek: 5,
        startTime: "08:00",
        endTime: "12:00",
        userId: instructor.id,
      },
      // Sábado, das 09:00 às 15:00
      {
        dayOfWeek: 6,
        startTime: "09:00",
        endTime: "15:00",
        userId: instructor.id,
      },
    ],
  });

  console.log(`Disponibilidade criada para o instrutor ${instructor.name}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
