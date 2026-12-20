import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { configureApp, parseCorsOrigins } from './app.setup';

async function bootstrap() {
  if (!process.env.JWT_SECRET) {
    throw new Error(
      'JWT_SECRET is not set. Add it to backend/.env (local) or to the service environment (production).',
    );
  }

  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ logger: true }),
  );

  configureApp(app);

  const apiVersion = process.env.API_VERSION || 'v1';
  const port = process.env.PORT || 3001;
  await app.listen(port, '0.0.0.0');

  console.log(`
┌─────────────────────────────────────────────┐
│  METAOS LABS Backend                        │
│  Running on http://localhost:${port}/${apiVersion}      │
│  Environment: ${process.env.NODE_ENV || 'development'}                    │
└─────────────────────────────────────────────┘
  `);
  console.log(`CORS allowed origins: ${parseCorsOrigins(process.env.CORS_ORIGIN).join(', ')}`);
}

bootstrap();
