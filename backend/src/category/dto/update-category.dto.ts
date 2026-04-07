import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateCategoryDto {
  @ApiProperty({
    description: 'Category name',
    example: 'БИО',
    required: false,
  })
  @IsString()
  @IsOptional()
  name?: string;
}
