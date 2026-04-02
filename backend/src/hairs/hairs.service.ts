import { Hair, Photos } from '@entities';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateHairDto, UpdateHairDto } from './dto';
import { PhotosService } from 'src/photos/photos.service';
import { HairQueryBuilder } from './hairs.queryBuilder';

@Injectable()
export class HairsService {
  constructor(
    @InjectRepository(Hair)
    private readonly hairRepository: Repository<Hair>,
    private readonly photosService: PhotosService,
    private readonly hairQueryBuilder: HairQueryBuilder,
  ) {}

  async createHair(
    createHairDto: CreateHairDto,
    files: Express.Multer.File[],
  ): Promise<{ hair: Hair; photos: Photos[] }> {
    try {
      const hair = await this.hairRepository.save(createHairDto);
      const photos = await this.photosService.uploadPhotos(files, {
        hairId: hair.id,
      });
      return { hair: hair, photos: photos as Photos[] };
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getAllHairs() {
    const hairs = await this.hairQueryBuilder.findAllHairs();
    return hairs;
  }

  async getHairById(id: string) {
    const hair = await this.hairQueryBuilder.findHairById(id);
    if (!hair) {
      throw new NotFoundException('Hair not found');
    }
    return hair;
  }

  async updateHair(id: string, updateHairDto: UpdateHairDto) {
    return this.hairRepository.update(id, updateHairDto);
  }
}
