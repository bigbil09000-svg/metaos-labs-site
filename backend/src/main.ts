import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ logger: true }),
  );

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  });

  // API versioning prefix
  const apiVersion = process.env.API_VERSION || 'v1';
  app.setGlobalPrefix(apiVersion);

  const port = process.env.PORT || 3001;
  await app.listen(port, '0.0.0.0');

  console.log(`
┌─────────────────────────────────────────────┐
│  METAOS LABS Backend                        │
│  Running on http://localhost:${port}/${apiVersion}      │
│  Environment: ${process.env.NODE_ENV || 'development'}                    │
└─────────────────────────────────────────────┘
  `);
}

bootstrap();
