import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Entreprise } from '../entreprises/entreprise.entity';
import { User } from '../users/user.entity';

@Entity('stages')
export class Stage {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Entreprise, (entreprise) => entreprise.stages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'entrepriseId' })
  entreprise: Entreprise;

  @Column()
  entrepriseId: number;

  @Column({ length: 20 })
  anneeScolaire: string;

  @Column({ length: 100, nullable: true })
  stagiaireNom: string;

  @Column({ length: 100, nullable: true })
  stagiairePrenom: string;

  @Column({ type: 'date', nullable: true })
  dateDebut: Date;

  @Column({ type: 'date', nullable: true })
  dateFin: Date;

  @Column({ type: 'boolean', default: false })
  estOccupe: boolean;

  @Column({ type: 'text', nullable: true })
  commentaire: string;

  @ManyToOne(() => User, (user) => user.stages)
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @Column()
  createdById: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
