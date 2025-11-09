const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');

const db = new Database('mapstage.db');

console.log('🌱 Seeding database...\n');

// Créer les filières
console.log('Creating filieres...');
const insertFiliere = db.prepare('INSERT OR IGNORE INTO filieres (id, nom, description) VALUES (?, ?, ?)');
insertFiliere.run(1, 'CIEL', 'Cybersécurité, Informatique et réseaux, Électronique');
insertFiliere.run(2, 'MELEK', 'Métiers de l\'Électricité et de ses Environnements Connectés');

// Créer l'utilisateur admin
console.log('Creating admin user...');
const hashedPassword = bcrypt.hashSync('admin123', 10);
const insertUser = db.prepare('INSERT OR IGNORE INTO users (id, username, email, password, role) VALUES (?, ?, ?, ?, ?)');
insertUser.run(1, 'admin', 'admin@mapstage.fr', hashedPassword, 'admin');

// Créer des entreprises d'exemple
console.log('Creating entreprises...');
const insertEntreprise = db.prepare(`
  INSERT OR IGNORE INTO entreprises
  (nom, adresse, ville, codePostal, telephone, email, latitude, longitude, filiereId, description)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

// Entreprises CIEL
insertEntreprise.run('TechnoSoft Bordeaux', '15 Rue Sainte-Catherine', 'Bordeaux', '33000', '0556123456', 'contact@technosoft.fr', 44.837789, -0.57918, 1, 'Entreprise spécialisée dans le développement logiciel et la cybersécurité');
insertEntreprise.run('InfoSec La Rochelle', '8 Avenue du Général de Gaulle', 'La Rochelle', '17000', '0546987654', 'info@infosec-lr.fr', 46.160329, -1.151139, 1, 'Cabinet de conseil en sécurité informatique');
insertEntreprise.run('DataNetwork Poitiers', '22 Boulevard du Grand Cerf', 'Poitiers', '86000', '0549111222', 'contact@datanetwork.fr', 46.580224, 0.340375, 1, 'Spécialiste des réseaux et infrastructures');
insertEntreprise.run('CyberProtect Limoges', '45 Rue François Chénieux', 'Limoges', '87000', '0555333444', 'contact@cyberprotect.fr', 45.833619, 1.261105, 1, 'Solutions de protection des données et cybersécurité');
insertEntreprise.run('ElectroSys Pau', '12 Avenue Jean Biray', 'Pau', '64000', '0559777888', 'info@electrosys.fr', 43.296482, -0.370797, 1, 'Conception et maintenance de systèmes électroniques');
insertEntreprise.run('NetServices Angoulême', '7 Place Saint-Martial', 'Angoulême', '16000', '0545555666', 'contact@netservices.fr', 45.648377, 0.156820, 1, 'Services informatiques et réseaux pour entreprises');

// Entreprises MELEK
insertEntreprise.run('ElecPlus Bordeaux', '30 Cours de la Somme', 'Bordeaux', '33800', '0556999888', 'contact@elecplus.fr', 44.826106, -0.563166, 2, 'Installation et maintenance électrique');
insertEntreprise.run('SmartElec Bayonne', '18 Rue du Port Neuf', 'Bayonne', '64100', '0559444555', 'info@smartelec.fr', 43.492949, -1.474841, 2, 'Domotique et installations électriques intelligentes');
insertEntreprise.run('EnergieConnect Niort', '25 Rue Ricard', 'Niort', '79000', '0549222333', 'contact@energieconnect.fr', 46.323889, -0.464322, 2, 'Solutions d\'énergie connectée et gestion intelligente');
insertEntreprise.run('ElecTech Périgueux', '10 Cours Montaigne', 'Périgueux', '24000', '0553666777', 'info@electech.fr', 45.184702, 0.721757, 2, 'Électricité générale et systèmes connectés');
insertEntreprise.run('AutoElec Agen', '14 Boulevard Carnot', 'Agen', '47000', '0553888999', 'contact@autoelec.fr', 44.203142, 0.616394, 2, 'Automatisation et électricité industrielle');
insertEntreprise.run('GreenElec Brive', '5 Avenue Edmond Michelet', 'Brive-la-Gaillarde', '19100', '0555123987', 'info@greenelec.fr', 45.158611, 1.533333, 2, 'Énergies renouvelables et installations électriques');

// Créer quelques stages occupés
console.log('Creating sample stages...');
const insertStage = db.prepare(`
  INSERT OR IGNORE INTO stages
  (entrepriseId, anneeScolaire, stagiaireNom, stagiairePrenom, dateDebut, dateFin, estOccupe, createdById)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

insertStage.run(1, '2024-2025', 'Dupont', 'Jean', '2024-11-15', '2025-01-15', 1, 1);
insertStage.run(3, '2024-2025', 'Martin', 'Sophie', '2024-11-01', '2024-12-20', 1, 1);
insertStage.run(7, '2024-2025', 'Bernard', 'Lucas', '2024-10-15', '2024-12-15', 1, 1);
insertStage.run(9, '2024-2025', 'Petit', 'Emma', '2024-11-20', '2025-01-20', 1, 1);

console.log('\n✅ Database seeded successfully!');
console.log('\n📊 Stats:');
console.log('- Filières: 2 (CIEL, MELEK)');
console.log('- Entreprises: 12 (6 CIEL, 6 MELEK)');
console.log('- Stages occupés: 4');
console.log('- Admin user: admin / admin123\n');

db.close();
