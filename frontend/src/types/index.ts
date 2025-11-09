export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'chef_travaux';
}

export interface Filiere {
  id: number;
  nom: string;
  description?: string;
}

export interface Entreprise {
  id: number;
  nom: string;
  adresse: string;
  ville: string;
  codePostal: string;
  telephone?: string;
  email?: string;
  latitude: number;
  longitude: number;
  photo?: string;
  description?: string;
  filiere: Filiere;
  filiereId: number;
  estOccupe: boolean;
  stagiaireNom?: string;
  stagiairePrenom?: string;
  dateDebut?: string;
  dateFin?: string;
}

export interface Stage {
  id: number;
  entrepriseId: number;
  anneeScolaire: string;
  stagiaireNom?: string;
  stagiairePrenom?: string;
  dateDebut?: string;
  dateFin?: string;
  estOccupe: boolean;
  commentaire?: string;
  createdById: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  role?: 'admin' | 'chef_travaux';
}
