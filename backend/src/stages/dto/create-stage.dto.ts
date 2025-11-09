import { IsNumber, IsString, IsBoolean, IsOptional, IsDateString } from 'class-validator';

export class CreateStageDto {
  @IsNumber()
  entrepriseId: number;

  @IsString()
  @IsOptional()
  anneeScolaire?: string;

  @IsString()
  @IsOptional()
  stagiaireNom?: string;

  @IsString()
  @IsOptional()
  stagiairePrenom?: string;

  @IsDateString()
  @IsOptional()
  dateDebut?: string;

  @IsDateString()
  @IsOptional()
  dateFin?: string;

  @IsBoolean()
  @IsOptional()
  estOccupe?: boolean;

  @IsString()
  @IsOptional()
  commentaire?: string;
}

export class UpdateStageDto extends CreateStageDto {}
