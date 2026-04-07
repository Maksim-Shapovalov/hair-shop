import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '@entities/Product.entity';
import { Photos } from '@entities/Photos.entity';

@Injectable()
export class ProductsQueryBuilder {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async findAllProducts() {
    const preferredPhotoIdSubquery = this.productRepository.manager
      .createQueryBuilder()
      .select('p.id')
      .from(Photos, 'p')
      .where('p.productId = product.id')
      .orderBy('p.isMainPic', 'DESC')
      .addOrderBy('p.id', 'DESC')
      .limit(1);

    return this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndMapOne(
        'product.photo',
        Photos,
        'photo',
        `photo.id = (${preferredPhotoIdSubquery.getQuery()})`,
      )
      .getMany();
  }

  async findProductById(id: string) {
    const preferredPhotoIdSubquery = this.productRepository.manager
      .createQueryBuilder()
      .select('p.id')
      .from(Photos, 'p')
      .where('p.productId = product.id')
      .orderBy('p.isMainPic', 'DESC')
      .addOrderBy('p.id', 'DESC')
      .limit(1);

    return this.productRepository
      .createQueryBuilder('product')
      .where('product.id = :id', { id })
      .leftJoinAndMapOne(
        'product.photo',
        Photos,
        'photo',
        `photo.id = (${preferredPhotoIdSubquery.getQuery()})`,
      )
      .getOne();
  }

  async findProductsByName(query: string) {
    const preferredPhotoIdSubquery = this.productRepository.manager
      .createQueryBuilder()
      .select('p.id')
      .from(Photos, 'p')
      .where('p.productId = product.id')
      .orderBy('p.isMainPic', 'DESC')
      .addOrderBy('p.id', 'DESC')
      .limit(1);

    return this.productRepository
      .createQueryBuilder('product')
      .where('product.name ILIKE :query', { query: `%${query}%` })
      .leftJoinAndMapOne(
        'product.photo',
        Photos,
        'photo',
        `photo.id = (${preferredPhotoIdSubquery.getQuery()})`,
      )
      .getMany();
  }
}
