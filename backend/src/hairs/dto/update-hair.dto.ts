import { BaseColor } from '@entities/enum';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
} from 'class-validator';

export class UpdateHairDto {
  @ApiProperty({ description: 'The name of the hair', example: 'Hair_v2' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'The hair description', example: 'Описание_v2' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'The hair color', example: 'Black' })
  @IsString()
  @IsOptional()
  color?: string;

  @ApiProperty({ description: 'The hair shade', example: '01' })
  @IsString()
  @IsOptional()
  shade?: string;

  @ApiProperty({
    description: 'The hair base color',
    example: BaseColor.COLORED,
    enum: BaseColor,
  })
  @IsEnum(BaseColor)
  @IsOptional()
  baseColor?: BaseColor;

  @ApiProperty({ description: 'The hair price', example: 1990 })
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
