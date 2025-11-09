import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Entreprise } from './entreprise.entity';
import { Stage } from '../stages/stage.entity';
import { CreateEntrepriseDto, UpdateEntrepriseDto } from './dto/create-entreprise.dto';

@Injectable()
export class EntreprisesService {
  constructor(
    @InjectRepository(Entreprise)
    private entrepriseRepository: Repository<Entreprise>,
    @InjectRepository(Stage)
    private stageRepository: Repository<Stage>,
  ) {}

  async findAll(filiere?: string, annee?: string) {
    const currentYear = annee || `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`;

    const query = this.entrepriseRepository
      .createQueryBuilder('e')
      .leftJoinAndSelect('e.filiere', 'f')
      .leftJoin(
        'stages',
        's',
        's.entrepriseId = e.id AND s.anneeScolaire = :annee',
        { annee: currentYear },
      )
      .addSelect([
        'COALESCE(s.estOccupe, 0) as estOccupe',
        's.stagiaireNom',
        's.stagiairePrenom',
        's.dateDebut',
        's.dateFin',
      ]);

    if (filiere) {
      query.where('f.nom = :filiere', { filiere });
    }

    const entreprises = await query.orderBy('e.nom', 'ASC').getRawAndEntities();

    return entreprises.entities.map((entreprise, index) => ({
      ...entreprise,
      estOccupe: entreprises.raw[index]?.estOccupe || false,
      stagiaireNom: entreprises.raw[index]?.stagiaireNom,
      stagiairePrenom: entreprises.raw[index]?.stagiairePrenom,
      dateDebut: entreprises.raw[index]?.dateDebut,
      dateFin: entreprises.raw[index]?.dateFin,
    }));
  }

  async findOne(id: number, annee?: string) {
    const currentYear = annee || `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`;

    const entreprise = await this.entrepriseRepository.findOne({
      where: { id },
      relations: ['filiere'],
    });

    if (!entreprise) {
      throw new NotFoundException('Entreprise non trouvée');
    }

    const stage = await this.stageRepository.findOne({
      where: {
        entrepriseId: id,
        anneeScolaire: currentYear,
      },
    });

    return {
      ...entreprise,
      estOccupe: stage?.estOccupe || false,
      stagiaireNom: stage?.stagiaireNom,
      stagiairePrenom: stage?.stagiairePrenom,
      dateDebut: stage?.dateDebut,
      dateFin: stage?.dateFin,
    };
  }

  async create(createDto: CreateEntrepriseDto) {
    const entreprise = this.entrepriseRepository.create(createDto);
    const saved = await this.entrepriseRepository.save(entreprise);

    return {
      success: true,
      id: saved.id,
      message: 'Entreprise créée avec succès',
    };
  }

  async update(id: number, updateDto: UpdateEntrepriseDto) {
    const entreprise = await this.entrepriseRepository.findOne({ where: { id } });

    if (!entreprise) {
      throw new NotFoundException('Entreprise non trouvée');
    }

    await this.entrepriseRepository.update(id, updateDto);

    return {
      success: true,
      message: 'Entreprise mise à jour avec succès',
    };
  }

  async remove(id: number) {
    const result = await this.entrepriseRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Entreprise non trouvée');
    }

    return {
      success: true,
      message: 'Entreprise supprimée avec succès',
    };
  }
}
