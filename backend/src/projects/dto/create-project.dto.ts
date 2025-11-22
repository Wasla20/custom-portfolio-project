import { IsString, IsBoolean, IsOptional, IsUrl } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  title: string;

  @IsString()
  slug: string;

  @IsString()
  description: string;

  @IsString()
  @IsOptional()
  image?: string;

  @IsString()
  techStack: string;

  @IsUrl()
  @IsOptional()
  githubUrl?: string;

  @IsUrl()
  @IsOptional()
  liveUrl?: string;

  @IsBoolean()
  @IsOptional()
  featured?: boolean;
}