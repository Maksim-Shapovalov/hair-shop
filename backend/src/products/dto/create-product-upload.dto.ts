import { ApiProperty } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto';

export class CreateProductUploadDto extends CreateProductDto {
  @ApiProperty({ description: 'The name of the product', example: 'Product' })
  declare name: string;

  @ApiProperty({ description: 'The product description', example: 'Описание' })
  declare description: string;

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
    description: 'Product photos (multipart files)',
  })
  declare files: any[];
}
