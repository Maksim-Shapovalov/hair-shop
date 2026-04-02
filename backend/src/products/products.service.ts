import { Photos } from '@entities/Photos.entity';
import { Product } from '@entities/Product.entity';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto, UpdateProductDto } from './dto';
import { PhotosService } from 'src/photos/photos.service';
import { ProductsQueryBuilder } from './products.queryBuilder';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    private readonly photosService: PhotosService,
    private readonly productQueryBuilder: ProductsQueryBuilder,
  ) {}

  async createProduct(
    createProductDto: CreateProductDto,
    files: Express.Multer.File[],
  ): Promise<{ product: Product; photos: Photos[] }> {
    try {
      const product = await this.productRepository.save(createProductDto);
      const photos = await this.photosService.uploadPhotos(files, {
        productId: product.id,
      });
      return { product: product, photos: photos as Photos[] };
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getAllProducts() {
    const products = await this.productQueryBuilder.findAllProducts();
    return products;
  }

  async getProductById(id: string) {
    const product = await this.productQueryBuilder.findProductById(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async updateProduct(id: string, updateProductDto: UpdateProductDto) {
    return this.productRepository.update(id, updateProductDto);
  }
}
