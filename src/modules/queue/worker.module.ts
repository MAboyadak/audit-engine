import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuditProcessor } from './processors/audit.processor';
import { AuditModule } from '../audit/audit.module';
import { DatabaseModule } from '../database/database.module';
import { LoggerModule } from '../../logger/logger.module';
import { WinstonModule } from 'nest-winston';
import { WinstonLoggerFactory } from '../../common/config/logger.conf';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        prefix: 'auditing',
        connection: {
          host: configService.get('REDIS_HOST', 'localhost'),
          port: Number(configService.get('REDIS_PORT', 6379)),
          password: configService.get('REDIS_PASSWORD'),
          db: 0,
        },
      }),
      inject: [ConfigService],
    }),
    BullModule.registerQueue({
      name: 'audit-queue',
    }),
    WinstonModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => WinstonLoggerFactory(configService),
    }),
    LoggerModule,
    AuditModule,
  ],
  providers: [AuditProcessor],
})
export class WorkerModule {}


