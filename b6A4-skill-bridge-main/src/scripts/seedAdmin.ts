import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const seedAdmin = async () => {
  try {
    const adminEmail = 'admin@skillbridge.com';
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail },
    });

    if (existingAdmin) {
      console.log('✅ Admin user already exists. Skipping seed.');
      return;
    }

    const hashedPassword = await bcrypt.hash('admin123', 12);

    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        role: Role.ADMIN,
        name: 'SkillBridge Admin',
      },
    });

    console.log('✅ Admin user created successfully.');
  } catch (error) {
    console.error('❌ Error seeding admin user:', error);
  } finally {
    await prisma.$disconnect();
  }
};

seedAdmin();