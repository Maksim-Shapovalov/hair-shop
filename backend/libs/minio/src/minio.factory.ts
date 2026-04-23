import { FactoryProvider, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Minio from 'minio';

const logger = new Logger('MinioFactory');

export const MINIO_CLIENT = Symbol('MINIO_CLIENT');

export const minioClientFactory: FactoryProvider<Minio.Client | undefined> = {
  provide: MINIO_CLIENT,
  useFactory: async (configService: ConfigService) => {
    const useSSL =
      configService.get<string>('MINIO_USE_SSL') === 'true' || false;

    try {
      const minioClient = new Minio.Client({
        endPoint: configService.get<string>('MINIO_ENDPOINT', 'localhost'),
        port: +configService.get<number>('MINIO_PORT', 9000),
        useSSL,
        accessKey: configService.get<string>('MINIO_ROOT_USER', 'minioadmin'),
        secretKey: configService.get<string>(
          'MINIO_ROOT_PASSWORD',
          'minioadmin',
        ),
      });

      const bucketName = configService.get<string>(
        'MINIO_BUCKET_NAME',
        'default',
      );
      const isBucketExists = await minioClient.bucketExists(bucketName);
      if (!isBucketExists) {
        await minioClient.makeBucket(bucketName);
        logger.verbose(
          `Initial bucket "${bucketName}" has been successfully created`,
        );
      }

      const policy = {
        Version: '2012-10-17',
        Statement: [
          {
            Effect: 'Allow',
            Principal: { AWS: ['*'] },
            Action: ['s3:GetObject'],
            Resource: [`arn:aws:s3:::${bucketName}/*`],
          },
        ],
      };

      await minioClient.setBucketPolicy(bucketName, JSON.stringify(policy));

      logger.verbose('MINIO Client started successfully');
      return minioClient;
    } catch (e) {
      logger.error('An error occured in MINIO client', e);
    }
  },
  inject: [ConfigService],
};
