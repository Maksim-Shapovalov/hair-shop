import { Product } from '@entities';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { PhotosModule } from 'src/photos/photos.module';
import { ProductsQueryBuilder } from './products.queryBuilder';
import { CategoryModule } from 'src/category/category.module';

@Module({
  imports: [TypeOrmModule.forFeature([Product]), PhotosModule, CategoryModule],
  controllers: [ProductsController],
  providers: [ProductsService, ProductsQueryBuilder],
})
export class ProductsModule {}
