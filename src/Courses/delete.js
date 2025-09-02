import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.courses.delete({
    where: {
      id: "3c20473b-5ed3-40ff-8fdc-6e8db8b4cc35" // coloque o ID do curso que deseja excluir
    }
  });

  console.log("Curso excluído com sucesso!");
  console.log(result);
}

main();
