import {
  Body,
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { PhotosService } from './photos.service';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { UploadPhotoDto } from './dto';

@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @ApiOperation({ summary: 'Upload photos' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['files'],
      properties: {
        files: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
        isMainPic: {
          type: 'boolean',
          description: 'Main photo flag',
          example: false,
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Photos uploaded successfully',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          fileUrl: { type: 'string' },
          mimeType: { type: 'string' },
          isMainPic: { type: 'boolean' },
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request',
  })
  @Post()
  @UseInterceptors(FilesInterceptor('files', 6))
  async upload(
    @Body() body: UploadPhotoDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.photosService.uploadPhotos(files, body);
  }
}
