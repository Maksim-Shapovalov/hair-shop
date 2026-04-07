import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
} from 'class-validator';

export class UpdateProductDto {
  @ApiProperty({ description: 'Product name', example: 'Product_v2', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({
    description: 'Product description',
    example: 'Описание_v2',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Price', example: 2490, required: false })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  @Type(() => Number)
  price?: number;

  @ApiProperty({
    description: 'Category UUID',
    example: 'b9bc7094-b772-4d53-b1ed-c5261457c7ec',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  categoryId?: string;
}
