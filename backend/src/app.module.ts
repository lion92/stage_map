import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { EntreprisesModule } from './entreprises/entreprises.module';
import { StagesModule } from './stages/stages.module';
import { FilieresModule } from './filieres/filieres.module';
import { User } from './users/user.entity';
import { Entreprise } from './entreprises/entreprise.entity';
import { Stage } from './stages/stage.entity';
import { Filiere } from './filieres/filiere.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'better-sqlite3',
        database: 'mapstage.db',
        entities: [User, Entreprise, Stage, Filiere],
        synchronize: true, // À désactiver en production !
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    EntreprisesModule,
    StagesModule,
    FilieresModule,
  ],
})
export class AppModule {}
