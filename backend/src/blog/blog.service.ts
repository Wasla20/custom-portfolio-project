import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBlogPostDto } from './dto/create-blog-post.dto';
import { UpdateBlogPostDto } from './dto/update-blog-post.dto';
import { BlogPost } from './entities/blog-post.entity';

@Injectable()
export class BlogService {
  constructor(
    @InjectRepository(BlogPost)
    private blogRepository: Repository<BlogPost>,
  ) {}

  create(createBlogPostDto: CreateBlogPostDto) {
    const post = this.blogRepository.create(createBlogPostDto);
    return this.blogRepository.save(post);
  }

  findAll() {
    return this.blogRepository.find({
      where: { published: true },
      relations: ['category'],
      order: { createdAt: 'DESC' },
    });
  }

  findOne(id: number) {
    return this.blogRepository.findOne({
      where: { id },
      relations: ['category'],
    });
  }

  findBySlug(slug: string) {
    return this.blogRepository.findOne({
      where: { slug, published: true },
      relations: ['category'],
    });
  }

  async update(id: number, updateBlogPostDto: UpdateBlogPostDto) {
    await this.blogRepository.update(id, updateBlogPostDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.blogRepository.delete(id);
    return { deleted: true };
  }
}