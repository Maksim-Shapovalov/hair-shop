import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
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

  @Column({ type: 'uuid' })
  categoryId: string;

  @OneToOne(() => Photos, (photos) => photos.hair, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  photo: Photos;
}
