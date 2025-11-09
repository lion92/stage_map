import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Filiere } from './filiere.entity';

@Injectable()
export class FilieresService {
  constructor(
    @InjectRepository(Filiere)
    private filiereRepository: Repository<Filiere>,
  ) {}

  async findAll() {
    return this.filiereRepository.find({
      order: { nom: 'ASC' },
    });
  }
}
