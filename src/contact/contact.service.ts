import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactEntity } from './entities/contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { WhatsappService } from '../whatsapp/whatsapp.service';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactEntity)
    private readonly contactRepository: Repository<ContactEntity>,
    private readonly whatsappService: WhatsappService,
  ) {}

  async create(createContactDto: CreateContactDto): Promise<ContactEntity> {
    // Save to database
    const contact = this.contactRepository.create(createContactDto);
    const saved = await this.contactRepository.save(contact);

    // Send WhatsApp notification
    await this.whatsappService.sendContactNotification({
      name: createContactDto.name,
      contactNo: createContactDto.contactNo,
      email: createContactDto.email,
      description: createContactDto.description,
    });

    return saved;
  }

  async findAll(): Promise<ContactEntity[]> {
    return this.contactRepository.find({ order: { createdAt: 'DESC' } });
  }
}
