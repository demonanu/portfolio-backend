import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UploadedFiles,
  UseInterceptors,
  ParseIntPipe,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { ExperienceService } from './experience.service';
import { CreateExperienceDto } from './dto/create-experience.dto';

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const multerStorage = diskStorage({
  destination: './uploads',
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filename: (_req: any, file: any, cb: any) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    cb(null, `${uuidv4()}${extname(file.originalname as string)}`);
  },
});

interface UploadedFiles {
  logo?: Express.Multer.File[];
  attachments?: Express.Multer.File[];
}

@Controller('experience')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Get()
  findAll() {
    return this.experienceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.experienceService.findOne(id);
  }

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'logo', maxCount: 1 },
        { name: 'attachments', maxCount: 10 },
      ],
      { storage: multerStorage },
    ),
  )
  create(
    @Body() dto: CreateExperienceDto,
    @UploadedFiles() files: UploadedFiles,
  ) {
    return this.experienceService.create(dto, files ?? {});
  }

  @Post(':id/upload')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'logo', maxCount: 1 },
        { name: 'attachments', maxCount: 10 },
      ],
      { storage: multerStorage },
    ),
  )
  uploadFiles(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: UploadedFiles,
  ) {
    return this.experienceService.uploadFiles(id, files ?? {});
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.experienceService.remove(id);
  }
}
