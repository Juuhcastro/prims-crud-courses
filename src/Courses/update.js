import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.courses.update({
    where: {
      id: "d3c13144-f7b0-46a9-bc93-d06abf67abf8" // coloque o ID do curso que deseja atualizar
    },
    data: {
      duration: 300,
      name: "Curso de React Native - Atualizado",
      description: "Curso atualizado com novos conteúdos e exercícios práticos"
    }
  });

  console.log(result);
}

main();
