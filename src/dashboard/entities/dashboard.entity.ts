import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('dashboard')
export class DashboardEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  role: string;

  @Column()
  company: string;

  @Column()
  university: string;

  @Column()
  degree: string;

  @Column()
  currentCity: string;

  @Column()
  hometown: string;

  @Column()
  passion: string;

  @Column({ type: 'text' })
  bio: string;

  // Links — all optional, change anytime
  @Column({ nullable: true })
  universityLink: string;

  @Column({ nullable: true })
  currentCityLink: string;

  @Column({ nullable: true })
  hometownLink: string;

  @Column({ nullable: true })
  passionLink: string;

  @Column({ nullable: true })
  linkedinUrl: string;

  @Column({ nullable: true })
  companyLink: string;
}
