import { IsString, IsInt, Min, Max, IsOptional } from 'class-validator';

export class CreateSkillDto {
  @IsString()
  name: string;

  @IsInt()
  @Min(0)
  @Max(100)
  proficiency: number;

  @IsString()
  @IsOptional()
  icon?: string;
}