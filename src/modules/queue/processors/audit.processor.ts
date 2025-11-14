import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable } from '@nestjs/common';
import { AuditService } from '../../audit/services/audit.service';
import { CreateAuditLogDto } from '../../audit/dto/create-audit-log.dto';
import { LoggerService } from '@/logger/logger.service';

@Processor('audit-queue')
@Injectable()
export class AuditProcessor extends WorkerHost {
  constructor(private auditService: AuditService, private logger: LoggerService) {
    super();
  }

  async process(job: Job<CreateAuditLogDto>): Promise<void> {
    try {
      await this.auditService.createAuditLog(job.data);
      this.logger.log(`Processed audit log for store: ${job.data.store_id}`);
    } catch (error) {
      this.logger.error(`Failed to process audit log: ${error}`);
      throw error; // This will trigger retry logic
    }
  }
}

