import { Controller, Post, Get, Body, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { AuditService } from '../services/audit.service';
import { QueueService } from '../../queue/services/queue.service';
import { CreateAuditLogDto } from '../dto/create-audit-log.dto';
import { QueryAuditLogsDto } from '../dto/query-audit-logs.dto';
import { LoggerService } from '@/logger/logger.service';

@Controller('audit')
export class AuditController {
  constructor(
    private auditService: AuditService,
    private queueService: QueueService,
    private readonly logger: LoggerService,
  ) {}

  @Post('logs')
  @HttpCode(HttpStatus.ACCEPTED)
  async createAuditLog(@Body() createAuditLogDto: CreateAuditLogDto) {    
    try {
      const job = await this.queueService.addAuditJob(createAuditLogDto);
      this.logger.log(`Audit log queued successfully for store: ${createAuditLogDto.store_id}`);
      
      return {
        message: 'Audit log queued for processing',
        jobId: job.id,
      };
    } catch (error) {
      this.logger.error(`Failed to queue audit log for store: ${createAuditLogDto.store_id}`, { error: error });
      throw error;
    }
  }

  @Get('logs')
  async getAuditLogs(@Query() queryAuditLogsDto: QueryAuditLogsDto) {
    try {
      const result = await this.auditService.queryAuditLogs(queryAuditLogsDto);
      return result;
    } catch (error) {
      this.logger.error(`Failed to query audit logs for store: ${queryAuditLogsDto.store_id}`, { error: error });
      throw error;
    }
  }
}
