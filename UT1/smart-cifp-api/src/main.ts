import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './estancias/common/filters/http-exception.filter';
import { LoggingInterceptor } from './estancias/common/interceptors/logging.interceptor';
import { TransformInterceptor } from './estancias/common/interceptors/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new TransformInterceptor(),
  );

  app.useGlobalFilters(new HttpExceptionFilter());

  // 3001 para no chocar con invernadero-api (3000)
  await app.listen(process.env.PORT ?? 3001);
}
void bootstrap();
