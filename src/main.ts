import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import { envs } from './confing';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  // Crear aplicación normal
  const app = await NestFactory.create(AppModule);

  // Conectar microservicio TCP
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      port: envs.PORT,
    },
  });

  // Pipes globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Arrancar solo el microservicio (sin HTTP)
  await app.startAllMicroservices();

  logger.log(`Products microservice running on port ${envs.PORT}`);
}
bootstrap();
