import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseColor } from './enum';
import { Photos } from './Photos.entity';

@Entity()
export class Hair {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 500 })
  description: string;

  @Column({})
  color: string;

  @Column()
  shade: string;

  @Column({ type: 'enum', enum: BaseColor })
  baseColor: BaseColor;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @OneToMany(() => Photos, (photos) => photos.hair, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  photos: Photos[];

  // Virtual field for query builder projection of preferred photo.
  photo?: Photos;
}
