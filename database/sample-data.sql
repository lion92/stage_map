-- Données d'exemple pour MapStage
USE mapstage;

-- Quelques entreprises d'exemple en Nouvelle-Aquitaine

-- Entreprises CIEL (Cybersécurité, Informatique et réseaux, Électronique)
INSERT INTO entreprises (nom, adresse, ville, code_postal, telephone, email, latitude, longitude, filiere_id, description) VALUES
('TechnoSoft Bordeaux', '15 Rue Sainte-Catherine', 'Bordeaux', '33000', '0556123456', 'contact@technosoft.fr', 44.837789, -0.57918, 1, 'Entreprise spécialisée dans le développement logiciel et la cybersécurité'),
('InfoSec La Rochelle', '8 Avenue du Général de Gaulle', 'La Rochelle', '17000', '0546987654', 'info@infosec-lr.fr', 46.160329, -1.151139, 1, 'Cabinet de conseil en sécurité informatique'),
('DataNetwork Poitiers', '22 Boulevard du Grand Cerf', 'Poitiers', '86000', '0549111222', 'contact@datanetwork.fr', 46.580224, 0.340375, 1, 'Spécialiste des réseaux et infrastructures'),
('CyberProtect Limoges', '45 Rue François Chénieux', 'Limoges', '87000', '0555333444', 'contact@cyberprotect.fr', 45.833619, 1.261105, 1, 'Solutions de protection des données et cybersécurité'),
('ElectroSys Pau', '12 Avenue Jean Biray', 'Pau', '64000', '0559777888', 'info@electrosys.fr', 43.296482, -0.370797, 1, 'Conception et maintenance de systèmes électroniques'),
('NetServices Angoulême', '7 Place Saint-Martial', 'Angoulême', '16000', '0545555666', 'contact@netservices.fr', 45.648377, 0.156820, 1, 'Services informatiques et réseaux pour entreprises'),

-- Entreprises MELEK (Métiers de l'Électricité et de ses Environnements Connectés)
('ElecPlus Bordeaux', '30 Cours de la Somme', 'Bordeaux', '33800', '0556999888', 'contact@elecplus.fr', 44.826106, -0.563166, 2, 'Installation et maintenance électrique'),
('SmartElec Bayonne', '18 Rue du Port Neuf', 'Bayonne', '64100', '0559444555', 'info@smartelec.fr', 43.492949, -1.474841, 2, 'Domotique et installations électriques intelligentes'),
('EnergieConnect Niort', '25 Rue Ricard', 'Niort', '79000', '0549222333', 'contact@energieconnect.fr', 46.323889, -0.464322, 2, 'Solutions d\'énergie connectée et gestion intelligente'),
('ElecTech Périgueux', '10 Cours Montaigne', 'Périgueux', '24000', '0553666777', 'info@electech.fr', 45.184702, 0.721757, 2, 'Électricité générale et systèmes connectés'),
('AutoElec Agen', '14 Boulevard Carnot', 'Agen', '47000', '0553888999', 'contact@autoelec.fr', 44.203142, 0.616394, 2, 'Automatisation et électricité industrielle'),
('GreenElec Brive', '5 Avenue Edmond Michelet', 'Brive-la-Gaillarde', '19100', '0555123987', 'info@greenelec.fr', 45.158611, 1.533333, 2, 'Énergies renouvelables et installations électriques');

-- Quelques exemples de stages déjà occupés (année scolaire 2024-2025)
INSERT INTO stages (entreprise_id, annee_scolaire, stagiaire_nom, stagiaire_prenom, date_debut, date_fin, est_occupe, created_by) VALUES
(1, '2024-2025', 'Dupont', 'Jean', '2024-11-15', '2025-01-15', true, 1),
(3, '2024-2025', 'Martin', 'Sophie', '2024-11-01', '2024-12-20', true, 1),
(7, '2024-2025', 'Bernard', 'Lucas', '2024-10-15', '2024-12-15', true, 1),
(9, '2024-2025', 'Petit', 'Emma', '2024-11-20', '2025-01-20', true, 1);

-- Afficher un résumé
SELECT
    'Total entreprises' as Info,
    COUNT(*) as Nombre
FROM entreprises
UNION ALL
SELECT
    CONCAT('Entreprises ', f.nom) as Info,
    COUNT(*) as Nombre
FROM entreprises e
JOIN filieres f ON e.filiere_id = f.id
GROUP BY f.nom
UNION ALL
SELECT
    'Stages occupés' as Info,
    COUNT(*) as Nombre
FROM stages
WHERE est_occupe = true AND annee_scolaire = '2024-2025';
