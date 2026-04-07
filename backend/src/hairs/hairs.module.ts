import { Hair } from '@entities';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HairsController } from './hairs.controller';
import { HairsService } from './hairs.service';
import { PhotosModule } from 'src/photos/photos.module';
import { HairQueryBuilder } from './hairs.queryBuilder';
import { CategoryModule } from 'src/category/category.module';

@Module({
  imports: [TypeOrmModule.forFeature([Hair]), PhotosModule, CategoryModule],
  controllers: [HairsController],
  providers: [HairsService, HairQueryBuilder],
})
export class HairsModule {}
