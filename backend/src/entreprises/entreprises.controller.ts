import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { EntreprisesService } from './entreprises.service';
import { CreateEntrepriseDto, UpdateEntrepriseDto } from './dto/create-entreprise.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('entreprises')
export class EntreprisesController {
  constructor(private entreprisesService: EntreprisesService) {}

  @Get()
  async findAll(
    @Query('filiere') filiere?: string,
    @Query('annee') annee?: string,
  ) {
    return this.entreprisesService.findAll(filiere, annee);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: number,
    @Query('annee') annee?: string,
  ) {
    return this.entreprisesService.findOne(id, annee);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async create(@Body() createDto: CreateEntrepriseDto) {
    return this.entreprisesService.create(createDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async update(
    @Param('id') id: number,
    @Body() updateDto: UpdateEntrepriseDto,
  ) {
    return this.entreprisesService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async remove(@Param('id') id: number) {
    return this.entreprisesService.remove(id);
  }
}
