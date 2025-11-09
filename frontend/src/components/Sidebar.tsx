import React, { useState } from 'react';
import type { Entreprise, Filiere } from '../types';
import '../styles/Sidebar.css';

interface SidebarProps {
  entreprises: Entreprise[];
  filieres: Filiere[];
  selectedFiliere: string;
  onFiliereChange: (filiere: string) => void;
  showAvailable: boolean;
  showOccupied: boolean;
  onShowAvailableChange: (show: boolean) => void;
  onShowOccupiedChange: (show: boolean) => void;
  onCitySearch: (city: string, radius: number) => void;
  onClearRadius: () => void;
  onEntrepriseClick: (entreprise: Entreprise) => void;
  hasSearchRadius: boolean;
  onEditEntreprise?: (entreprise: Entreprise) => void;
  onDeleteEntreprise?: (id: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  entreprises,
  filieres,
  selectedFiliere,
  onFiliereChange,
  showAvailable,
  showOccupied,
  onShowAvailableChange,
  onShowOccupiedChange,
  onCitySearch,
  onClearRadius,
  onEntrepriseClick,
  hasSearchRadius,
  onEditEntreprise,
  onDeleteEntreprise,
}) => {
  const [citySearch, setCitySearch] = useState('');
  const [radius, setRadius] = useState(20);

  const handleCitySearch = () => {
    if (citySearch.trim()) {
      onCitySearch(citySearch, radius);
    }
  };

  const totalEntreprises = entreprises.length;
  const availableCount = entreprises.filter(e => !e.estOccupe).length;
  const occupiedCount = entreprises.filter(e => e.estOccupe).length;

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <h2>Filtres de recherche</h2>

        {/* Filtre par filière */}
        <div className="filter-section">
          <h3>Filière</h3>
          <div className="filter-group">
            <label>
              <input
                type="radio"
                name="filiere"
                value=""
                checked={selectedFiliere === ''}
                onChange={(e) => onFiliereChange(e.target.value)}
              />
              <span>Toutes les filières</span>
            </label>
            {filieres.map((filiere) => (
              <label key={filiere.id}>
                <input
                  type="radio"
                  name="filiere"
                  value={filiere.nom}
                  checked={selectedFiliere === filiere.nom}
                  onChange={(e) => onFiliereChange(e.target.value)}
                />
                <span>{filiere.nom}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Filtre par disponibilité */}
        <div className="filter-section">
          <h3>Disponibilité</h3>
          <div className="filter-group">
            <label>
              <input
                type="checkbox"
                checked={showAvailable}
                onChange={(e) => onShowAvailableChange(e.target.checked)}
              />
              <span className="badge badge-green">Disponibles</span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={showOccupied}
                onChange={(e) => onShowOccupiedChange(e.target.checked)}
              />
              <span className="badge badge-red">Occupées</span>
            </label>
          </div>
        </div>

        {/* Recherche par rayon */}
        <div className="filter-section">
          <h3>Recherche par rayon</h3>
          <div className="form-group">
            <input
              type="text"
              id="city-search"
              placeholder="Nom de la ville..."
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCitySearch()}
            />
            <button
              onClick={handleCitySearch}
              className="btn btn-primary"
              type="button"
            >
              Rechercher
            </button>
          </div>
          <div className="form-group">
            <label htmlFor="radius">
              Rayon : <span id="radius-value">{radius}</span> km
            </label>
            <input
              type="range"
              id="radius"
              min="5"
              max="100"
              value={radius}
              step="5"
              onChange={(e) => setRadius(Number(e.target.value))}
            />
          </div>
          {hasSearchRadius && (
            <button
              onClick={onClearRadius}
              className="btn btn-secondary"
              type="button"
            >
              Effacer le rayon
            </button>
          )}
        </div>

        {/* Statistiques */}
        <div className="stats-section">
          <h3>Statistiques</h3>
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Total entreprises :</span>
              <span className="stat-value">{totalEntreprises}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Disponibles :</span>
              <span className="stat-value stat-green">{availableCount}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Occupées :</span>
              <span className="stat-value stat-red">{occupiedCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des entreprises */}
      <div className="entreprises-list">
        <h3>Entreprises ({entreprises.length})</h3>
        <div className="entreprises-container">
          {entreprises.map((entreprise) => (
            <div
              key={entreprise.id}
              className="entreprise-card"
            >
              <div onClick={() => onEntrepriseClick(entreprise)} style={{ cursor: 'pointer', flex: 1 }}>
                <h4>{entreprise.nom}</h4>
                <p className="entreprise-ville">{entreprise.ville}</p>
                <p className="entreprise-filiere">{entreprise.filiere.nom}</p>
                <span className={`badge ${entreprise.estOccupe ? 'badge-red' : 'badge-green'}`}>
                  {entreprise.estOccupe ? 'Occupée' : 'Disponible'}
                </span>
              </div>
              {(onEditEntreprise || onDeleteEntreprise) && (
                <div className="entreprise-actions">
                  {onEditEntreprise && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditEntreprise(entreprise);
                      }}
                      className="btn-icon btn-edit"
                      title="Modifier"
                    >
                      ✏️
                    </button>
                  )}
                  {onDeleteEntreprise && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteEntreprise(entreprise.id);
                      }}
                      className="btn-icon btn-delete"
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
