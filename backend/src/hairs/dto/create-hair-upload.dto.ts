import { ApiProperty } from '@nestjs/swagger';
import { BaseColor } from '@entities/enum';

import { CreateHairDto } from './create-hair.dto';

export class CreateHairUploadDto extends CreateHairDto {
  @ApiProperty({ description: 'The name of the hair', example: 'Hair' })
  declare name: string;

  @ApiProperty({ description: 'The hair description', example: 'Описание' })
  declare description: string;

  @ApiProperty({ description: 'Color text', example: 'Black' })
  declare color: string;

  @ApiProperty({ description: 'Hair shade', example: '01' })
  declare shade: string;

  @ApiProperty({
    description: 'Base color enum',
    example: 'WARM',
    enum: BaseColor,
  })
  declare baseColor: BaseColor;

  @ApiProperty({ description: 'Price', example: 1990 })
  declare price: number;

  @ApiProperty({
    description: 'Category UUID',
    example: 'b9bc7094-b772-4d53-b1ed-c5261457c7ec',
  })
  declare categoryId: string;

  @ApiProperty({
    type: 'array',
    items: { type: 'string', format: 'binary' },
    description: 'Hair photos (multipart files)',
  })
  declare files: any[];
}
