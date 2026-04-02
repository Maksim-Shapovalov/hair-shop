import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as Minio from 'minio';
import path from 'node:path';
import { promises as fs } from 'node:fs';
import type { Express } from 'express';

import { Hair } from '@entities/Hair.entity';
import { Product } from '@entities/Product.entity';
import { Photos } from '@entities/Photos.entity';
import { MINIO_CLIENT } from '@minio/minio.factory';
import { UploadPhotoDto } from './dto';

@Injectable()
export class PhotosService {
  constructor(
    @Inject(MINIO_CLIENT) private readonly minio: Minio.Client,
    private readonly config: ConfigService,
    @InjectRepository(Photos)
    private readonly photosRepository: Repository<Photos>,
  ) {}

  async uploadPhotos(
    files: Express.Multer.File[],
    body: UploadPhotoDto,
  ): Promise<
    Array<{ id: string; fileUrl: string; mimeType: string; isMainPic: boolean }>
  > {
    if (!Array.isArray(files) || files.length === 0) {
      throw new BadRequestException('No files provided');
    }

    if (files.length > 6) {
      throw new BadRequestException('You can upload up to 6 images at a time');
    }

    const bucket = this.config.getOrThrow<string>('MINIO_BUCKET_NAME');
    const endpoint = this.config.getOrThrow<string>('MINIO_ENDPOINT');
    const port = this.config.getOrThrow<number>('MINIO_PORT');
    const useSSL =
      this.config.getOrThrow<string>('MINIO_USE_SSL') === 'true' || false;

    // Ссылка для браузера: протокол + порт соответствуют MINIO_USE_SSL и MINIO_PORT
    const protocol = useSSL ? 'https' : 'http';
    const baseUrl = `${protocol}://${endpoint}:${port}`;

    const isMainPic = body.isMainPic ?? false;

    return Promise.all(
      files.map(async (file) => {
        const mimeType = file.mimetype || 'application/octet-stream';
        const extension = this.getExtensionFromMimeOrName(
          file.originalname,
          mimeType,
        );

        const objectAppendix = this.genRandomString(12);
        const objectName = `${objectAppendix}.${extension}`;

        // `FilesInterceptor` uses multer storage. In some configs `buffer` exists,
        // otherwise we read from `file.path` (disk storage).
        const filePath = file.path;
        if (!file.buffer && !filePath) {
          throw new BadRequestException('Uploaded file has no buffer or path');
        }

        const data = file.buffer ? file.buffer : await fs.readFile(filePath);
        const length = file.size ?? data.length;

        try {
          await this.minio.putObject(bucket, objectName, data, length, {
            'Content-Type': mimeType,
          });
        } finally {
          if (!file.buffer && filePath) {
            await fs.unlink(filePath).catch(() => undefined);
          }
        }

        const fileUrl = `${baseUrl}/${bucket}/${objectName}`;

        const photoEntity = this.photosRepository.create({
          fileUrl,
          mimeType,
          isMainPic,
          ...(body.hairId ? { hair: { id: body.hairId } as Hair } : {}),
          ...(body.productId
            ? { product: { id: body.productId } as Product }
            : {}),
        });

        const saved = await this.photosRepository.save(photoEntity);

        return {
          id: saved.id,
          fileUrl: saved.fileUrl,
          mimeType: saved.mimeType,
          isMainPic: saved.isMainPic,
        };
      }),
    );
  }

  private genRandomString(length: number) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let out = '';
    for (let i = 0; i < length; i += 1) {
      out += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return out;
  }

  private getExtensionFromMimeOrName(originalName: string, mimeType: string) {
    const fromName = path.extname(originalName).replace('.', '').trim();
    if (fromName) return fromName;

    if (mimeType === 'image/png') return 'png';
    if (mimeType === 'image/webp') return 'webp';
    if (mimeType === 'image/jpeg') return 'jpg';
    if (mimeType === 'image/gif') return 'gif';

    return 'jpg';
  }
}
