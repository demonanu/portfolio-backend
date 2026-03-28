import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExperienceEntity } from './entities/experience.entity';
import { CreateExperienceDto } from './dto/create-experience.dto';
import * as fs from 'fs';
import * as path from 'path';

interface UploadedFiles {
  logo?: { filename: string }[];
  attachments?: { filename: string }[];
}

@Injectable()
export class ExperienceService implements OnModuleInit {
  constructor(
    @InjectRepository(ExperienceEntity)
    private readonly experienceRepository: Repository<ExperienceEntity>,
  ) {}

  async onModuleInit() {
    const uploadsDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const count = await this.experienceRepository.count();
    if (count === 0) {
      await this.experienceRepository.save({
        company: 'Chirpn IT Solutions',
        role: 'Frontend Intern',
        description:
          'Worked as a Frontend Intern building responsive web interfaces using modern JavaScript frameworks. Collaborated with the design and backend teams to deliver user-friendly features.',
        location: 'Remote',
        startDate: 'Jan 2024',
        endDate: 'Jun 2024',
        isVisible: true,
        sortOrder: 0,
        attachments: [],
      });
    }
  }

  async findAll(): Promise<ExperienceEntity[]> {
    return this.experienceRepository.find({
      where: { isVisible: true },
      order: { sortOrder: 'ASC', createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<ExperienceEntity> {
    const exp = await this.experienceRepository.findOne({ where: { id } });
    if (!exp) throw new NotFoundException(`Experience #${id} not found`);
    return exp;
  }

  async create(dto: CreateExperienceDto, files: UploadedFiles): Promise<ExperienceEntity> {
    const experience = this.experienceRepository.create({
      ...dto,
      companyLogo: files.logo?.[0]?.filename
        ? `uploads/${files.logo[0].filename}`
        : undefined,
      attachments: files.attachments?.map((f) => `uploads/${f.filename}`) ?? [],
    });
    return this.experienceRepository.save(experience);
  }

  async uploadFiles(id: number, files: UploadedFiles): Promise<ExperienceEntity> {
    const experience = await this.findOne(id);

    if (files.logo?.[0]) {
      experience.companyLogo = `uploads/${files.logo[0].filename}`;
    }

    if (files.attachments?.length) {
      const existing = experience.attachments ?? [];
      experience.attachments = [
        ...existing,
        ...files.attachments.map((f) => `uploads/${f.filename}`),
      ];
    }

    return this.experienceRepository.save(experience);
  }

  async remove(id: number): Promise<void> {
    const experience = await this.findOne(id);
    await this.experienceRepository.remove(experience);
  }
}
