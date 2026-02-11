import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const defaultPassword = process.env.DEFAULT_USER_PASSWORD;

  if (!defaultPassword) {
    console.error('Warning: DEFAULT_USER_PASSWORD not set in .env');
    process.exit(1);
  }

  const hashedPassword = await bcrypt.hash(defaultPassword, 10);

  const users = [];
  for (let i = 1; i <= 10; i++) {
    users.push({
      name: `User ${i}`,
      email: `user${i}@example.com`,
      password: hashedPassword,
    });
  }

  await prisma.user.createMany({
    data: users,
  });

  console.log('Seeded 10 users');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
