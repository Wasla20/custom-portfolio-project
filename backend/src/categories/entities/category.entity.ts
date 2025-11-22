import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { BlogPost } from '../../blog/entities/blog-post.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @OneToMany(() => BlogPost, (post) => post.category)
  posts: BlogPost[];
}