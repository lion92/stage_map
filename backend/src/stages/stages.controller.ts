import { Controller, Get, Post, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { StagesService } from './stages.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('stages')
export class StagesController {
  constructor(private stagesService: StagesService) {}

  @Get()
  async findAll(@Query('annee') annee?: string) {
    return this.stagesService.findAll(annee);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createOrUpdate(
    @Body() createDto: CreateStageDto,
    @Request() req,
  ) {
    return this.stagesService.createOrUpdate(createDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: number) {
    return this.stagesService.remove(id);
  }
}
