import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import * as fs from 'fs';

async function bootstrap() {
  // Keep the force load, it ensures .env is read correctly
  const envPath = process.cwd() + '/.env';
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }

  const app = await NestFactory.create(AppModule);

  // Enable CORS for your Frontend
  app.enableCors({
    origin: [
      'http://localhost:5173', // Local url
      'https://dashboard-bookstore.vercel.app', // Vercel url
    ],
    credentials: true,
  });

  await app.listen(3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
  console.log(`GraphQL Playground: ${await app.getUrl()}/graphql`);
}
bootstrap();
