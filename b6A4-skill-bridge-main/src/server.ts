import { Server } from 'http';
import app from './app';
import prisma from './lib/prisma';

const PORT = process.env.PORT || 5000;
let server: Server;

async function bootstrap() {
  try {
    // Although Prisma connects lazily, we connect explicitly here
    // to ensure the database is ready before starting the server.
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    server = app.listen(PORT, () => {
      console.log(`🚀 SkillBridge server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to connect to database', error);
    process.exit(1);
  }
}

const shutdown = async (signal: string) => {
  console.log(`
${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      console.log('🛑 Server closed');
      await prisma.$disconnect();
      console.log('🔌 Disconnected from database.');
      process.exit(0);
    });
  } else {
    await prisma.$disconnect();
    console.log('🔌 Disconnected from database.');
    process.exit(0);
  }
};

// Start the server
bootstrap();

// Listen for shutdown signals
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));