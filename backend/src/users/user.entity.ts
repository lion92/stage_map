import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Stage } from '../stages/stage.entity';

export enum UserRole {
  ADMIN = 'admin',
  CHEF_TRAVAUX = 'chef_travaux',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 100 })
  username: string;

  @Column({ unique: true, length: 150 })
  email: string;

  @Column({ length: 255 })
  @Exclude()
  password: string;

  @Column({
    type: 'varchar',
    length: 50,
    default: 'chef_travaux',
  })
  role: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Stage, (stage) => stage.createdBy)
  stages: Stage[];
}
