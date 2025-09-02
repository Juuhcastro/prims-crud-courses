import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.courses.create({
    data: {
      name: "Curso de Prisma ORM",
      duration: 150,
      description: "Domine o Prisma ORM para modelar e manipular bancos de dados"
    }
  });

  console.log(result);
}

main();
