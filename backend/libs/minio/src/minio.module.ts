import { minioClientFactory } from './minio.factory';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  providers: [minioClientFactory],
  exports: [minioClientFactory],
})
export class MinioModule {}
