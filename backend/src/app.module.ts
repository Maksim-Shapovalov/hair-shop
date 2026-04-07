import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MinioModule } from '@minio';
import { DatabaseModule } from '@database/database.module';
import { PhotosModule } from './photos/photos.module';
import { HairsModule } from './hairs/hairs.module';
import { ProductsModule } from './products/products.module';
import { CategoryModule } from './category/category.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MinioModule,
    DatabaseModule,
    PhotosModule,
    HairsModule,
    ProductsModule,
    CategoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
