import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from '../../database/entities/audit-log.entity';
import { CreateAuditLogDto } from '../dto/create-audit-log.dto';
import { QueryAuditLogsDto } from '../dto/query-audit-logs.dto';
import { LoggerService } from '../../../logger/logger.service';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
    private logger: LoggerService,
  ) {}

  async createAuditLog(auditData: CreateAuditLogDto): Promise<AuditLog> {
    const auditLog = this.auditLogRepository.create(auditData);
    const savedAuditLog = await this.auditLogRepository.save(auditLog);
    this.logger.log('Audit log created', { savedAuditLog });
    return savedAuditLog;
  }

  async queryAuditLogs(query: QueryAuditLogsDto) {
    const { 
      start_date, 
      end_date, 
      store_id, 
      actor_id, 
      actor_type, 
      actor_name,
      resource_type, 
      resource_id, 
      branch_ids, 
      action, 
      screen,
      screen_ar,
      section,
      section_ar,
      search,
      page, 
      limit 
    } = query;
    
    const start = new Date(start_date);
    const end = new Date(end_date);

    const queryBuilder = this.auditLogRepository
      .createQueryBuilder('audit')
      .where('audit.store_id = :store_id', { store_id })
      .andWhere('audit.created_at BETWEEN :start_date AND :end_date', { start_date: start, end_date: end });

    if (actor_id) {
      queryBuilder.andWhere('audit.actor_id = :actor_id', { actor_id });
    }

    if (actor_type) {
      queryBuilder.andWhere('audit.actor_type = :actor_type', { actor_type });
    }

    if (actor_name) {
      queryBuilder.andWhere('audit.actor_name = :actor_name', { actor_name });
    }

    if (resource_type) {
      queryBuilder.andWhere('audit.resource_type = :resource_type', { resource_type });
    }

    if (resource_id) {
      queryBuilder.andWhere('audit.resource_id = :resource_id', { resource_id });
    }

    if (branch_ids && branch_ids.length > 0) {
      queryBuilder.andWhere('audit.branch_ids && :branch_ids', { branch_ids });
    }

    if (action) {
      queryBuilder.andWhere('audit.action = :action', { action });
    }

    if (screen) {
      queryBuilder.andWhere('audit.screen = :screen', { screen });
    }

    if (screen_ar) {
      queryBuilder.andWhere('audit.screen_ar = :screen_ar', { screen_ar });
    }

    if (section) {
      queryBuilder.andWhere('audit.section = :section', { section });
    }

    if (section_ar) {
      queryBuilder.andWhere('audit.section_ar = :section_ar', { section_ar });
    }

    if (search && search.trim().length > 0) {
      const keyword = `%${search.trim()}%`;
      queryBuilder.andWhere(
        '(audit.screen ILIKE :search OR audit.section ILIKE :search OR audit.action ILIKE :search OR audit.actor_name ILIKE :search)',
        { search: keyword },
      );
    }

    const [logs, total] = await queryBuilder
      .orderBy('audit.created_at', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(total / limit);
    const currentPage = page;
    const hasNextPage = currentPage < totalPages;
    const hasPreviousPage = currentPage > 1;

    return {
      logs,
      pagination: {
        current_page: currentPage,
        total_pages: totalPages,
        total_logs: total,
        has_next_page: hasNextPage,
        has_previous_page: hasPreviousPage,
      },
    };
  }
}

