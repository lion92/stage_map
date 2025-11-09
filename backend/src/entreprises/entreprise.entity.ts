import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Filiere } from '../filieres/filiere.entity';
import { Stage } from '../stages/stage.entity';

@Entity('entreprises')
export class Entreprise {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  nom: string;

  @Column({ length: 255 })
  adresse: string;

  @Column({ length: 100 })
  ville: string;

  @Column({ length: 10 })
  codePostal: string;

  @Column({ length: 20, nullable: true })
  telephone: string;

  @Column({ length: 150, nullable: true })
  email: string;

  @Column({ type: 'decimal', precision: 10, scale: 8 })
  latitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8 })
  longitude: number;

  @Column({ length: 255, nullable: true })
  photo: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @ManyToOne(() => Filiere, (filiere) => filiere.entreprises, { eager: true })
  @JoinColumn({ name: 'filiereId' })
  filiere: Filiere;

  @Column()
  filiereId: number;

  @OneToMany(() => Stage, (stage) => stage.entreprise)
  stages: Stage[];

  @CreateDateColumn()
  createdAt: Date;
}
