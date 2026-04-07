import { Hair } from '@entities/Hair.entity';
import { Photos } from '@entities/Photos.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class HairQueryBuilder {
  constructor(
    @InjectRepository(Hair)
    private readonly hairRepository: Repository<Hair>,
  ) {}

  async findAllHairs() {
    const preferredPhotoIdSubquery = this.hairRepository.manager
      .createQueryBuilder()
      .select('p.id')
      .from(Photos, 'p')
      .where('p.hairId = hair.id')
      .orderBy('p.isMainPic', 'DESC')
      .addOrderBy('p.id', 'DESC')
      .limit(1);

    return this.hairRepository
      .createQueryBuilder('hair')
      .leftJoinAndMapOne(
        'hair.photo',
        Photos,
        'photo',
        `photo.id = (${preferredPhotoIdSubquery.getQuery()})`,
      )
      .getMany();
  }

  async findHairById(id: string) {
    const preferredPhotoIdSubquery = this.hairRepository.manager
      .createQueryBuilder()
      .select('p.id')
      .from(Photos, 'p')
      .where('p.hairId = hair.id')
      .orderBy('p.isMainPic', 'DESC')
      .addOrderBy('p.id', 'DESC')
      .limit(1);

    return this.hairRepository
      .createQueryBuilder('hair')
      .where('hair.id = :id', { id })
      .leftJoinAndMapOne(
        'hair.photo',
        Photos,
        'photo',
        `photo.id = (${preferredPhotoIdSubquery.getQuery()})`,
      )
      .getOne();
  }

  async findHairsByName(query: string) {
    const preferredPhotoIdSubquery = this.hairRepository.manager
      .createQueryBuilder()
      .select('p.id')
      .from(Photos, 'p')
      .where('p.hairId = hair.id')
      .orderBy('p.isMainPic', 'DESC')
      .addOrderBy('p.id', 'DESC')
      .limit(1);

    return this.hairRepository
      .createQueryBuilder('hair')
      .where('hair.name ILIKE :query', { query: `%${query}%` })
      .leftJoinAndMapOne(
        'hair.photo',
        Photos,
        'photo',
        `photo.id = (${preferredPhotoIdSubquery.getQuery()})`,
      )
      .getMany();
  }
}
