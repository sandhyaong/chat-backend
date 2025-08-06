import * as dotenv from 'dotenv';
import * as path from 'path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createDocument } from './docs/swagger';
import { HttpExceptionFilter } from 'http-exception.filter';

// Dynamically load the environment file specified by ENV_FILE or default to '.env'
const envFile = process.env.ENV_FILE || '.env';
dotenv.config({ path: path.resolve(process.cwd(), envFile) });

console.log(`Loaded environment file: ${envFile}`);
console.log(
  `Environment Variables: PORT=${process.env.PORT}, NODE_ENV=${process.env.NODE_ENV}`,
);
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new HttpExceptionFilter());
  createDocument(app);
  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 3000}`,
  );
}
bootstrap();
