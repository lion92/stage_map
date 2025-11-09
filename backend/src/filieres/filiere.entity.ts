import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Entreprise } from '../entreprises/entreprise.entity';

@Entity('filieres')
export class Filiere {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 50 })
  nom: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => Entreprise, (entreprise) => entreprise.filiere)
  entreprises: Entreprise[];
}
