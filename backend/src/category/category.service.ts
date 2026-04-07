import { Category } from '@entities';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

const HAIR_CATEGORY_NAME = 'Волосы';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async createCategory(createCategoryDto: CreateCategoryDto) {
    return this.categoryRepository.save(createCategoryDto);
  }

  async getAllCategories() {
    return this.categoryRepository.find();
  }

  async getCategoryById(id: string) {
    const category = await this.categoryRepository.findOneBy({ id });
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  isHairCategory(category: Category) {
    return category.name.trim().toLowerCase() === HAIR_CATEGORY_NAME.toLowerCase();
  }

  async validateHairCategory(categoryId: string) {
    const category = await this.getCategoryById(categoryId);
    if (!this.isHairCategory(category)) {
      throw new BadRequestException(
        'Hair can only belong to category "Волосы"',
      );
    }

    return category;
  }

  async validateProductCategory(categoryId: string) {
    const category = await this.getCategoryById(categoryId);
    if (this.isHairCategory(category)) {
      throw new BadRequestException('Product cannot belong to category "Волосы"');
    }

    return category;
  }

  async updateCategory(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.categoryRepository.findOneBy({ id });
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return this.categoryRepository.save({
      ...category,
      ...updateCategoryDto,
    });
  }
}
