import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { entreprisesAPI, stagesAPI, filieresAPI } from '../services/api';
import type { Entreprise, Stage, Filiere } from '../types';
import '../styles/Statistics.css';

const Statistics: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [stages, setStages] = useState<Stage[]>([]);
  const [filieres, setFilieres] = useState<Filiere[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [entreprisesData, stagesData, filieresData] = await Promise.all([
        entreprisesAPI.getAll(),
        stagesAPI.getAll(),
        filieresAPI.getAll(),
      ]);
      setEntreprises(entreprisesData);
      setStages(stagesData);
      setFilieres(filieresData);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Statistiques générales
  const totalEntreprises = entreprises.length;
  const entreprisesOccupees = entreprises.filter(e => e.estOccupe).length;
  const entreprisesDisponibles = totalEntreprises - entreprisesOccupees;
  const tauxOccupation = totalEntreprises > 0 ? (entreprisesOccupees / totalEntreprises * 100).toFixed(1) : 0;

  // Statistiques par filière
  const statsByFiliere = filieres.map(filiere => {
    const entreprisesFiliere = entreprises.filter(e => e.filiereId === filiere.id);
    const occupees = entreprisesFiliere.filter(e => e.estOccupe).length;
    return {
      nom: filiere.nom,
      total: entreprisesFiliere.length,
      occupees,
      disponibles: entreprisesFiliere.length - occupees,
      tauxOccupation: entreprisesFiliere.length > 0
        ? (occupees / entreprisesFiliere.length * 100).toFixed(1)
        : 0
    };
  });

  // Statistiques par ville
  const statsByVille = entreprises.reduce((acc, e) => {
    if (!acc[e.ville]) {
      acc[e.ville] = { total: 0, occupees: 0, disponibles: 0 };
    }
    acc[e.ville].total++;
    if (e.estOccupe) {
      acc[e.ville].occupees++;
    } else {
      acc[e.ville].disponibles++;
    }
    return acc;
  }, {} as Record<string, { total: number; occupees: number; disponibles: number }>);

  const topVilles = Object.entries(statsByVille)
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, 5);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="statistics-page">
        <div className="loading">Chargement des statistiques...</div>
      </div>
    );
  }

  return (
    <div className="statistics-page">
      <header className="header">
        <div className="header-content">
          <h1>Statistiques - MapStage</h1>
          <div className="header-actions">
            <span className="user-info">
              Connecté en tant que <strong>{user?.username}</strong>
            </span>
            <button onClick={() => navigate('/')} className="btn btn-secondary" type="button">
              Retour à la carte
            </button>
            <button onClick={handleLogout} className="btn btn-small" type="button">
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <div className="statistics-content">
        {/* Statistiques globales */}
        <section className="stats-section">
          <h2>Vue d'ensemble</h2>
          <div className="stats-grid">
            <div className="stat-card stat-primary">
              <div className="stat-icon">🏢</div>
              <div className="stat-info">
                <div className="stat-value">{totalEntreprises}</div>
                <div className="stat-label">Entreprises totales</div>
              </div>
            </div>
            <div className="stat-card stat-success">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <div className="stat-value">{entreprisesDisponibles}</div>
                <div className="stat-label">Places disponibles</div>
              </div>
            </div>
            <div className="stat-card stat-danger">
              <div className="stat-icon">📌</div>
              <div className="stat-info">
                <div className="stat-value">{entreprisesOccupees}</div>
                <div className="stat-label">Places occupées</div>
              </div>
            </div>
            <div className="stat-card stat-info">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <div className="stat-value">{tauxOccupation}%</div>
                <div className="stat-label">Taux d'occupation</div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistiques par filière */}
        <section className="stats-section">
          <h2>Statistiques par filière</h2>
          <div className="filiere-stats">
            {statsByFiliere.map((stat) => (
              <div key={stat.nom} className="filiere-card">
                <h3>{stat.nom}</h3>
                <div className="filiere-numbers">
                  <div className="number-item">
                    <span className="number">{stat.total}</span>
                    <span className="label">Total</span>
                  </div>
                  <div className="number-item success">
                    <span className="number">{stat.disponibles}</span>
                    <span className="label">Disponibles</span>
                  </div>
                  <div className="number-item danger">
                    <span className="number">{stat.occupees}</span>
                    <span className="label">Occupées</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${stat.tauxOccupation}%` }}
                  ></div>
                </div>
                <div className="occupation-rate">{stat.tauxOccupation}% d'occupation</div>
              </div>
            ))}
          </div>
        </section>

        {/* Top 5 villes */}
        <section className="stats-section">
          <h2>Top 5 villes avec le plus d'entreprises</h2>
          <div className="ville-stats">
            {topVilles.map(([ville, stats], index) => (
              <div key={ville} className="ville-item">
                <div className="ville-rank">#{index + 1}</div>
                <div className="ville-info">
                  <div className="ville-name">{ville}</div>
                  <div className="ville-details">
                    <span className="badge badge-total">{stats.total} total</span>
                    <span className="badge badge-green">{stats.disponibles} dispo</span>
                    <span className="badge badge-red">{stats.occupees} occupé</span>
                  </div>
                </div>
                <div className="ville-bar">
                  <div
                    className="bar-fill bar-available"
                    style={{ width: `${(stats.disponibles / stats.total) * 100}%` }}
                  ></div>
                  <div
                    className="bar-fill bar-occupied"
                    style={{ width: `${(stats.occupees / stats.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Liste des stages actifs */}
        <section className="stats-section">
          <h2>Stages en cours ({entreprisesOccupees})</h2>
          <div className="stages-list">
            {entreprises
              .filter(e => e.estOccupe)
              .map(entreprise => (
                <div key={entreprise.id} className="stage-card">
                  <div className="stage-header">
                    <h4>{entreprise.nom}</h4>
                    <span className="badge badge-filiere">{entreprise.filiere.nom}</span>
                  </div>
                  <div className="stage-details">
                    <div className="detail-item">
                      <span className="icon">👤</span>
                      <span>{entreprise.stagiairePrenom} {entreprise.stagiaireNom}</span>
                    </div>
                    <div className="detail-item">
                      <span className="icon">📍</span>
                      <span>{entreprise.ville}</span>
                    </div>
                    {entreprise.dateDebut && entreprise.dateFin && (
                      <div className="detail-item">
                        <span className="icon">📅</span>
                        <span>
                          {new Date(entreprise.dateDebut).toLocaleDateString()} - {new Date(entreprise.dateFin).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Statistics;
