-- Base de données pour le projet MapStage
CREATE DATABASE IF NOT EXISTS mapstage CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mapstage;

-- Table des utilisateurs (chefs de travaux, administration)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'chef_travaux') DEFAULT 'chef_travaux',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des filières
CREATE TABLE IF NOT EXISTS filieres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL UNIQUE,
    description TEXT
);

-- Insertion des filières CIEL et MELEK
INSERT INTO filieres (nom, description) VALUES
('CIEL', 'Cybersécurité, Informatique et réseaux, ELectronique'),
('MELEK', 'Métiers de l\'ELectricité et de ses Environnements Connectés');

-- Table des entreprises
CREATE TABLE IF NOT EXISTS entreprises (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(200) NOT NULL,
    adresse VARCHAR(255) NOT NULL,
    ville VARCHAR(100) NOT NULL,
    code_postal VARCHAR(10) NOT NULL,
    telephone VARCHAR(20),
    email VARCHAR(150),
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    filiere_id INT NOT NULL,
    photo VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (filiere_id) REFERENCES filieres(id)
);

-- Table des stages
CREATE TABLE IF NOT EXISTS stages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    entreprise_id INT NOT NULL,
    annee_scolaire VARCHAR(20) NOT NULL,
    stagiaire_nom VARCHAR(100),
    stagiaire_prenom VARCHAR(100),
    date_debut DATE,
    date_fin DATE,
    est_occupe BOOLEAN DEFAULT FALSE,
    commentaire TEXT,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (entreprise_id) REFERENCES entreprises(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Index pour améliorer les performances
CREATE INDEX idx_entreprises_ville ON entreprises(ville);
CREATE INDEX idx_entreprises_filiere ON entreprises(filiere_id);
CREATE INDEX idx_stages_entreprise ON stages(entreprise_id);
CREATE INDEX idx_stages_annee ON stages(annee_scolaire);

-- Compte admin par défaut (password: admin123)
INSERT INTO users (username, email, password, role) VALUES
('admin', 'admin@mapstage.fr', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');
