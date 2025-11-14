import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm';

@Entity('audit_logs')
@Index(['store_id', 'created_at'])
@Index(['store_id', 'actor_id', 'created_at'])
@Index(['store_id', 'resource_type', 'resource_id', 'created_at'])
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'actor_id' })
  actor_id: string;

  @Column({ name: 'actor_type', nullable: true })
  actor_type?: string;

  @Column({ name: 'actor_name', nullable: true })
  actor_name?: string;

  @Column({ name: 'resource_type' })
  resource_type: string;

  @Column({ name: 'resource_id' })
  resource_id: string;

  @Column({ name: 'store_id' })
  store_id: string;

  @Column({ name: 'branch_ids', type: 'jsonb', nullable: true })
  branch_ids?: string[];

  @Column()
  action: string;

  @Column({ name: 'old_values', type: 'jsonb', nullable: true })
  old_values?: Record<string, any>;

  @Column({ name: 'new_values', type: 'jsonb', nullable: true })
  new_values?: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;

  @Column({ name: 'screen', nullable: true })
  screen?: string;

  @Column({ name: 'screen_ar', nullable: true })
  screen_ar?: string;


  @Column({ name: 'section', nullable: true })
  section?: string;

  @Column({ name: 'section_ar', nullable: true })
  section_ar?: string;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;
}