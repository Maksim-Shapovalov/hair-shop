import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseFactory } from './database.factory';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useClass: DatabaseFactory,
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
