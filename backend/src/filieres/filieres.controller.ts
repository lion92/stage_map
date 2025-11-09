import { Controller, Get } from '@nestjs/common';
import { FilieresService } from './filieres.service';

@Controller('filieres')
export class FilieresController {
  constructor(private filieresService: FilieresService) {}

  @Get()
  async findAll() {
    return this.filieresService.findAll();
  }
}
