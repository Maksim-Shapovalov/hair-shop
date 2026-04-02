import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UploadPhotoDto {
  @IsBoolean()
  @IsOptional()
  isMainPic?: boolean;

  @IsOptional()
  @IsString()
  productId?: string;

  @IsOptional()
  @IsString()
  hairId?: string;
}
