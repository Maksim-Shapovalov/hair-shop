import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Hair } from './Hair.entity';
import { Product } from './Product.entity';

@Entity()
export class Photos {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fileUrl: string;

  @Column()
  mimeType: string;

  @Column({ default: false })
  isMainPic: boolean;

  @Column({ type: 'uuid', nullable: true })
  hairId: string;

  @Column({ type: 'uuid', nullable: true })
  productId: string;

  @ManyToOne(() => Hair, (hair) => hair.photos, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'hairId' })
  hair: Hair;

  @ManyToOne(() => Product, (product) => product.photos, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'productId' })
  product: Product;
}
