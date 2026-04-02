import { Product } from '@entities/Product.entity';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { PhotosModule } from 'src/photos/photos.module';
import { ProductsQueryBuilder } from './products.queryBuilder';

@Module({
  imports: [TypeOrmModule.forFeature([Product]), PhotosModule],
  controllers: [ProductsController],
  providers: [ProductsService, ProductsQueryBuilder],
})
export class ProductsModule {}
