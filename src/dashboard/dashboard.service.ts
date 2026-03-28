import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DashboardEntity } from './entities/dashboard.entity';

@Injectable()
export class DashboardService implements OnModuleInit {
  constructor(
    @InjectRepository(DashboardEntity)
    private readonly dashboardRepository: Repository<DashboardEntity>,
  ) {}

  async onModuleInit() {
    const count = await this.dashboardRepository.count();
    if (count === 0) {
      await this.dashboardRepository.save({
        name: 'Anubhav Kumar',
        role: 'MEAN Stack Developer',
        company: 'Mehta Softech LLP',
        university: 'Lovely Professional University',
        degree: 'B.Tech CSE',
        currentCity: 'Ahmedabad, Gujarat',
        hometown: 'Gomia, Jharkhand',
        passion: 'Travelling',
        bio: "Hey, I'm Anubhav — a B.Tech CSE student and MEAN Stack Developer. I build things for the web, love exploring new places, and am always up for a good challenge.",
        universityLink: 'https://www.lpu.in',
        currentCityLink: 'https://maps.google.com/?q=Ahmedabad,Gujarat',
        hometownLink: 'https://maps.google.com/?q=Gomia,Jharkhand',
        passionLink: 'https://www.instagram.com',
        linkedinUrl: 'https://www.linkedin.com/in/anubhavkumar325/',
        companyLink: 'https://www.mehtasoftech.com',
      });
    }
  }

  async getProfile(): Promise<DashboardEntity> {
    const profiles = await this.dashboardRepository.find({ take: 1 });
    return profiles[0];
  }
}
