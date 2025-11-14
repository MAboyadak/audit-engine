import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule } from '@/logger/logger.module';
import { WinstonModule } from 'nest-winston';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './modules/database/database.module';
import { AuditModule } from './modules/audit/audit.module';
import { QueueModule } from './modules/queue/queue.module';
import { WinstonLoggerFactory } from '@/common/config/logger.conf';
import { TraceIdInterceptor } from './common/interceptors/trace-id.interceptor';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    WinstonModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => WinstonLoggerFactory(configService),
    }),
    LoggerModule,
    DatabaseModule,
    AuditModule,
    QueueModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService, TraceIdInterceptor],
})
export class AppModule {}
