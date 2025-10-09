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
      name: "Administrador",
      role: "ADMIN",
    },
  });

  console.log(`Instrutor criado: ${instructor.name} (ID: ${instructor.id})`);

  // 2. Criar as Aulas
  await prisma.lesson.createMany({
    data: [
      {
        title: "Aula Avulsa",
        description:
          "1 aula, sem compromisso mensal. Ideal para quem quer experimentar ou tem agenda irregular.",
        price: 100.0,
        duration: 60, // Assumindo que cada aula dura 60 minutos
        image: "/beginner-horse-riding-lesson.jpg", // Podemos manter as imagens ou atualizá-las depois
      },
      {
        title: "Pacote Mensal (1x semana)",
        description:
          "4 aulas por mês (1 aula por semana). Para manter a constância com o melhor custo-benefício.",
        price: 300.0,
        duration: 60, // Assumindo que cada aula dura 60 minutos
        image: "/advanced-horse-riding-lesson.jpg",
      },
      {
        title: "Pacote Mensal (2x semana)",
        description:
          "8 aulas por mês (2 aulas por semana). Para uma evolução mais rápida e maior conexão com os cavalos.",
        price: 600.0,
        duration: 60, // Assumindo que cada aula dura 60 minutos
        image: "/guided-horse-trail-ride-in-nature.jpg",
      },
    ],
  });

  console.log("Aulas criadas com sucesso.");

  // 3. Criar a disponibilidade PARA ESSE INSTRUTOR
  await prisma.availability.createMany({
    data: [
      // --- Segunda a Sexta ---
      // Bloco da Manhã: 07:00 - 11:00 (para aulas de 1h)
      {
        dayOfWeek: 1,
        startTime: "07:00",
        endTime: "11:00",
        userId: instructor.id,
      }, // Segunda
      {
        dayOfWeek: 2,
        startTime: "07:00",
        endTime: "11:00",
        userId: instructor.id,
      }, // Terça
      {
        dayOfWeek: 3,
        startTime: "07:00",
        endTime: "11:00",
        userId: instructor.id,
      }, // Quarta
      {
        dayOfWeek: 4,
        startTime: "07:00",
        endTime: "11:00",
        userId: instructor.id,
      }, // Quinta
      {
        dayOfWeek: 5,
        startTime: "07:00",
        endTime: "11:00",
        userId: instructor.id,
      }, // Sexta

      // Bloco da Tarde: 14:00 - 18:00 (para aulas de 1h)
      {
        dayOfWeek: 1,
        startTime: "14:00",
        endTime: "18:00",
        userId: instructor.id,
      }, // Segunda
      {
        dayOfWeek: 2,
        startTime: "14:00",
        endTime: "18:00",
        userId: instructor.id,
      }, // Terça
      {
        dayOfWeek: 3,
        startTime: "14:00",
        endTime: "18:00",
        userId: instructor.id,
      }, // Quarta
      {
        dayOfWeek: 4,
        startTime: "14:00",
        endTime: "18:00",
        userId: instructor.id,
      }, // Quinta
      {
        dayOfWeek: 5,
        startTime: "14:00",
        endTime: "18:00",
        userId: instructor.id,
      }, // Sexta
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
