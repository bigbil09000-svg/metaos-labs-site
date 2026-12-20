import { ValidationPipe } from '@nestjs/common';
import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import { AllExceptionsFilter } from './common/errors';

// Used when CORS_ORIGIN is not set: the site's own addresses plus local development.
const DEFAULT_CORS_ORIGINS = [
  'https://metaoslabs.com',
  'https://www.metaoslabs.com',
  'https://metaos-labs-site.vercel.app',
  'http://localhost:3000',
];

/**
 * Parses CORS_ORIGIN, which may list several origins separated by commas,
 * e.g. "https://metaoslabs.com,https://www.metaoslabs.com".
 * Trailing slashes are dropped because browsers never send them in the Origin header.
 */
export function parseCorsOrigins(value: string | undefined): string[] {
  const origins = (value ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  return origins.length > 0 ? origins : DEFAULT_CORS_ORIGINS;
}

/** Applies the global configuration shared by the server and the HTTP tests. */
export function configureApp(app: NestFastifyApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Turns AppError, ZodError and Prisma errors into proper HTTP responses
  // (e.g. 409 for an email that is already registered) instead of a generic 500.
  app.useGlobalFilters(new AllExceptionsFilter());

  app.enableCors({
    origin: parseCorsOrigins(process.env.CORS_ORIGIN),
    credentials: true,
  });

  app.setGlobalPrefix(process.env.API_VERSION || 'v1');
}
