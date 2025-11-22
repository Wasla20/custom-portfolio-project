import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { Skill } from './entities/skill.entity';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private skillsRepository: Repository<Skill>,
  ) {}

  create(createSkillDto: CreateSkillDto) {
    const skill = this.skillsRepository.create(createSkillDto);
    return this.skillsRepository.save(skill);
  }

  findAll() {
    return this.skillsRepository.find({
      order: { proficiency: 'DESC', name: 'ASC' },
    });
  }

  findOne(id: number) {
    return this.skillsRepository.findOne({ where: { id } });
  }

  async update(id: number, updateSkillDto: UpdateSkillDto) {
    await this.skillsRepository.update(id, updateSkillDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.skillsRepository.delete(id);
    return { deleted: true };
  }
}