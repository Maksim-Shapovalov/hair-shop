import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '@entities/Product.entity';
import { Photos } from '@entities/Photos.entity';
import { Category } from '@entities';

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
      .leftJoinAndMapOne(
        'product.category',
        Category,
        'category',
        'category.id = product.categoryId',
      )
      .getMany();
  }

  async findProductById(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: { photos: true },
    });
    if (product?.photos?.length) {
      product.photos.sort((a, b) => {
        if (a.isMainPic !== b.isMainPic) return a.isMainPic ? -1 : 1;
        return a.id.localeCompare(b.id);
      });
    }
    return product;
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
