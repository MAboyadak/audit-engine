import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { CreateAuditLogDto } from '../../audit/dto/create-audit-log.dto';

@Injectable()
export class QueueService {
  constructor(
    @InjectQueue('audit-queue') private auditQueue: Queue,
  ) {}

  async addAuditJob(auditData: CreateAuditLogDto) {
    return await this.auditQueue.add('process-audit', auditData, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
      removeOnComplete: false,
      removeOnFail: false,
    });
  }
}

