import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { TraceIdInterceptor } from './common/interceptors/trace-id.interceptor';

async function bootstrap() {
  
  const app = await NestFactory.create(AppModule);
  
  const logger = app.get(WINSTON_MODULE_NEST_PROVIDER);
  app.useLogger(logger);
  
  app.setGlobalPrefix('api');

  const traceIdInterceptor = app.get(TraceIdInterceptor);
  app.useGlobalInterceptors(traceIdInterceptor);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));

  app.useGlobalFilters({
    catch(exception: any): any {
      console.log('Unhandled exception: ', exception);
      throw exception;
    }
  } as any);
  
  const configService = app.get(ConfigService);
  const port = configService.get('PORT') ?? 3000;
  await app.listen(port);
  
  // Graceful shutdown hooks for zero-downtime reloads
  app.enableShutdownHooks();
  const shutdown = async (signal: string) => {
    logger.log(`Received ${signal}. Shutting down HTTP app...`);
    await app.close();
    process.exit(0);
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  logger.log(`🚀 Application is running on Port: ${port}`);
}
bootstrap();
