import { IsString, IsOptional, IsObject, IsArray, IsDateString } from 'class-validator';

export class CreateAuditLogDto {
  @IsString()
  actor_id: string;

  @IsOptional()
  @IsString()
  actor_type?: string;

  @IsOptional()
  @IsString()
  actor_name?: string;

  @IsString()
  resource_type: string;

  @IsString()
  resource_id: string;

  @IsString()
  store_id: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  branch_ids?: string[];

  @IsString()
  action: string;

  @IsOptional()
  @IsObject()
  old_values?: Record<string, any>;

  @IsOptional()
  @IsObject()
  new_values?: Record<string, any>;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @IsOptional()
  @IsString()
  screen?: string;

  @IsOptional()
  @IsString()
  screen_ar?: string;

  @IsOptional()
  @IsString()
  section?: string;

  @IsOptional()
  @IsString()
  section_ar?: string;

  @IsOptional()
  @IsDateString()
  created_at?: string;
}

