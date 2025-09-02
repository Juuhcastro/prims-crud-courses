import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const course = await prisma.courses.findUnique({
    where: {
      id: "d3c13144-f7b0-46a9-bc93-d06abf67abf8"
    }
  });

  console.log(course);
}

main();
