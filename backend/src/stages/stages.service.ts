import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stage } from './stage.entity';
import { CreateStageDto } from './dto/create-stage.dto';

@Injectable()
export class StagesService {
  constructor(
    @InjectRepository(Stage)
    private stageRepository: Repository<Stage>,
  ) {}

  async findAll(annee?: string) {
    const currentYear = annee || `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`;

    const stages = await this.stageRepository.find({
      where: { anneeScolaire: currentYear },
      relations: ['entreprise', 'entreprise.filiere', 'createdBy'],
      order: { createdAt: 'DESC' },
    });

    return stages.map((stage) => ({
      ...stage,
      entrepriseNom: stage.entreprise.nom,
      entrepriseVille: stage.entreprise.ville,
      filiereNom: stage.entreprise.filiere.nom,
      createdByUsername: stage.createdBy.username,
    }));
  }

  async createOrUpdate(createDto: CreateStageDto, userId: number) {
    const currentYear = createDto.anneeScolaire || `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`;

    const existing = await this.stageRepository.findOne({
      where: {
        entrepriseId: createDto.entrepriseId,
        anneeScolaire: currentYear,
      },
    });

    if (existing) {
      await this.stageRepository.update(existing.id, {
        stagiaireNom: createDto.stagiaireNom,
        stagiairePrenom: createDto.stagiairePrenom,
        dateDebut: createDto.dateDebut ? new Date(createDto.dateDebut) : null,
        dateFin: createDto.dateFin ? new Date(createDto.dateFin) : null,
        estOccupe: createDto.estOccupe ?? true,
        commentaire: createDto.commentaire,
      });

      return {
        success: true,
        message: 'Stage mis à jour avec succès',
        id: existing.id,
      };
    } else {
      const stage = this.stageRepository.create({
        ...createDto,
        anneeScolaire: currentYear,
        dateDebut: createDto.dateDebut ? new Date(createDto.dateDebut) : null,
        dateFin: createDto.dateFin ? new Date(createDto.dateFin) : null,
        estOccupe: createDto.estOccupe ?? true,
        createdById: userId,
      });

      const saved = await this.stageRepository.save(stage);

      return {
        success: true,
        message: 'Stage créé avec succès',
        id: saved.id,
      };
    }
  }

  async remove(id: number) {
    const result = await this.stageRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Stage non trouvé');
    }

    return {
      success: true,
      message: 'Stage libéré avec succès',
    };
  }
}
