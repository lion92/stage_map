import { IsString, IsEmail, IsNumber, IsOptional, MinLength, MaxLength } from 'class-validator';

export class CreateEntrepriseDto {
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  nom: string;

  @IsString()
  @MaxLength(255)
  adresse: string;

  @IsString()
  @MaxLength(100)
  ville: string;

  @IsString()
  @MaxLength(10)
  codePostal: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  telephone?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;

  @IsNumber()
  filiereId: number;

  @IsString()
  @IsOptional()
  photo?: string;

  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateEntrepriseDto extends CreateEntrepriseDto {}
