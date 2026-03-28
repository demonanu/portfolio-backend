import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('experiences')
export class ExperienceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  company: string;

  @Column()
  role: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  startDate: string; // e.g. "Jan 2024"

  @Column({ nullable: true })
  endDate: string; // e.g. "Jun 2024" or "Present"

  @Column({ nullable: true })
  companyLogo: string; // file path

  @Column({ type: 'simple-array', nullable: true })
  attachments: string[]; // array of file paths (letters, certificates etc.)

  @Column({ default: true })
  isVisible: boolean;

  @Column({ default: 0 })
  sortOrder: number;

  @CreateDateColumn()
  createdAt: Date;
}
