import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { entreprisesAPI, filieresAPI } from '../services/api';
import Map from '../components/Map';
import Sidebar from '../components/Sidebar';
import EntrepriseModal from '../components/EntrepriseModal';
import EntrepriseForm from '../components/EntrepriseForm';
import type { Entreprise, Filiere } from '../types';
import '../styles/MapPage.css';

const MapPage: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [filieres, setFilieres] = useState<Filiere[]>([]);
  const [selectedFiliere, setSelectedFiliere] = useState('');
  const [showAvailable, setShowAvailable] = useState(true);
  const [showOccupied, setShowOccupied] = useState(true);
  const [searchRadius, setSearchRadius] = useState<{ lat: number; lng: number; radius: number } | null>(null);
  const [selectedEntreprise, setSelectedEntreprise] = useState<Entreprise | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntreprise, setEditingEntreprise] = useState<Entreprise | null>(null);

  useEffect(() => {
    loadData();
  }, [selectedFiliere]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [entreprisesData, filieresData] = await Promise.all([
        entreprisesAPI.getAll(selectedFiliere || undefined),
        filieresAPI.getAll(),
      ]);
      setEntreprises(entreprisesData);
      setFilieres(filieresData);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCitySearch = async (city: string, radius: number) => {
    // Utiliser l'API Nominatim pour géocoder la ville
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)},Nouvelle-Aquitaine,France&format=json&limit=1`
      );
      const data = await response.json();

      if (data && data.length > 0) {
        setSearchRadius({
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon),
          radius,
        });
      } else {
        alert('Ville non trouvée');
      }
    } catch (error) {
      console.error('Erreur lors de la recherche de ville:', error);
      alert('Erreur lors de la recherche');
    }
  };

  const handleClearRadius = () => {
    setSearchRadius(null);
  };

  const filteredEntreprises = useMemo(() => {
    let filtered = entreprises;

    // Filtre par disponibilité
    if (!showAvailable || !showOccupied) {
      filtered = filtered.filter(e => {
        if (!showAvailable && !e.estOccupe) return false;
        if (!showOccupied && e.estOccupe) return false;
        return true;
      });
    }

    // Filtre par rayon
    if (searchRadius) {
      filtered = filtered.filter(e => {
        const distance = getDistance(
          searchRadius.lat,
          searchRadius.lng,
          e.latitude,
          e.longitude
        );
        return distance <= searchRadius.radius;
      });
    }

    return filtered;
  }, [entreprises, showAvailable, showOccupied, searchRadius]);

  // Calcul de distance entre deux points (formule de Haversine)
  const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Rayon de la Terre en km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const deg2rad = (deg: number): number => {
    return deg * (Math.PI / 180);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddEntreprise = () => {
    setEditingEntreprise(null);
    setIsFormOpen(true);
  };

  const handleEditEntreprise = (entreprise: Entreprise) => {
    setEditingEntreprise(entreprise);
    setIsFormOpen(true);
    setSelectedEntreprise(null);
  };

  const handleDeleteEntreprise = async (id: number) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ?')) {
      return;
    }

    try {
      await entreprisesAPI.delete(id);
      await loadData();
      setSelectedEntreprise(null);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression de l\'entreprise');
    }
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (editingEntreprise) {
        await entreprisesAPI.update(editingEntreprise.id, data);
      } else {
        await entreprisesAPI.create(data);
      }
      await loadData();
      setIsFormOpen(false);
      setEditingEntreprise(null);
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      throw error;
    }
  };

  return (
    <div className="map-page">
      <header className="header">
        <div className="header-content">
          <h1>MapStage - Nouvelle-Aquitaine</h1>
          <div className="header-actions">
            {isAuthenticated ? (
              <>
                <span className="user-info">
                  Connecté en tant que <strong>{user?.username}</strong>
                </span>
                <button
                  onClick={handleAddEntreprise}
                  className="btn btn-success"
                  type="button"
                >
                  + Ajouter une entreprise
                </button>
                <button
                  onClick={() => navigate('/statistics')}
                  className="btn btn-info"
                  type="button"
                >
                  📊 Statistiques
                </button>
                {user?.role === 'admin' && (
                  <button
                    onClick={() => navigate('/admin')}
                    className="btn btn-secondary"
                    type="button"
                  >
                    Administration
                  </button>
                )}
                <button onClick={handleLogout} className="btn btn-small" type="button">
                  Déconnexion
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="btn btn-primary"
                type="button"
              >
                Connexion
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="main-container">
        <Sidebar
          entreprises={filteredEntreprises}
          filieres={filieres}
          selectedFiliere={selectedFiliere}
          onFiliereChange={setSelectedFiliere}
          showAvailable={showAvailable}
          showOccupied={showOccupied}
          onShowAvailableChange={setShowAvailable}
          onShowOccupiedChange={setShowOccupied}
          onCitySearch={handleCitySearch}
          onClearRadius={handleClearRadius}
          onEntrepriseClick={setSelectedEntreprise}
          hasSearchRadius={!!searchRadius}
          onEditEntreprise={isAuthenticated ? handleEditEntreprise : undefined}
          onDeleteEntreprise={isAuthenticated ? handleDeleteEntreprise : undefined}
        />

        <main className="map-container">
          {isLoading ? (
            <div className="loading">Chargement de la carte...</div>
          ) : (
            <Map
              entreprises={filteredEntreprises}
              onEntrepriseClick={setSelectedEntreprise}
              searchRadius={searchRadius}
            />
          )}
        </main>
      </div>

      <EntrepriseModal
        entreprise={selectedEntreprise}
        onClose={() => setSelectedEntreprise(null)}
        onUpdate={loadData}
        onEdit={isAuthenticated ? handleEditEntreprise : undefined}
        onDelete={isAuthenticated ? handleDeleteEntreprise : undefined}
      />

      <EntrepriseForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingEntreprise(null);
        }}
        onSubmit={handleFormSubmit}
        filieres={filieres}
        initialData={editingEntreprise || undefined}
        mode={editingEntreprise ? 'edit' : 'create'}
      />
    </div>
  );
};

export default MapPage;
