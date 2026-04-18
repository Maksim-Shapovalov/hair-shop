import { Photos, Product } from '@entities';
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
import { CategoryService } from 'src/category/category.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    private readonly photosService: PhotosService,
    private readonly productQueryBuilder: ProductsQueryBuilder,
    private readonly categoryService: CategoryService,
  ) {}

  async createProduct(
    createProductDto: CreateProductDto,
    files: Express.Multer.File[],
  ): Promise<{ product: Product; photos: Photos[] }> {
    await this.categoryService.validateProductCategory(
      createProductDto.categoryId,
    );

    try {
      const product = await this.productRepository.save(createProductDto);
      const photos = await this.photosService.uploadPhotos(files, {
        productId: product.id,
      });
      return { product: product, photos: photos as Photos[] };
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Failed to create product';
      throw new BadRequestException(message);
    }
  }

  async getAllProducts(query?: string) {
    const normalizedQuery = query?.trim();
    const products = normalizedQuery
      ? await this.productQueryBuilder.findProductsByName(normalizedQuery)
      : await this.productQueryBuilder.findAllProducts();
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
    if (updateProductDto.categoryId) {
      await this.categoryService.validateProductCategory(
        updateProductDto.categoryId,
      );
    }

    return this.productRepository.update(id, updateProductDto);
  }
}
