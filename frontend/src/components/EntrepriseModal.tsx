import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { stagesAPI } from '../services/api';
import type { Entreprise } from '../types';
import '../styles/Modal.css';

interface EntrepriseModalProps {
  entreprise: Entreprise | null;
  onClose: () => void;
  onUpdate: () => void;
  onEdit?: (entreprise: Entreprise) => void;
  onDelete?: (id: number) => void;
}

const EntrepriseModal: React.FC<EntrepriseModalProps> = ({ entreprise, onClose, onUpdate, onEdit, onDelete }) => {
  const { isAuthenticated } = useAuth();
  const [isReserving, setIsReserving] = useState(false);
  const [stagiaireNom, setStagiaireNom] = useState('');
  const [stagiairePrenom, setStagiairePrenom] = useState('');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');

  if (!entreprise) return null;

  const handleReserve = async () => {
    if (!isAuthenticated) {
      alert('Vous devez être connecté pour réserver un stage');
      return;
    }

    setIsReserving(true);
    try {
      await stagesAPI.createOrUpdate({
        entrepriseId: entreprise.id,
        stagiaireNom,
        stagiairePrenom,
        dateDebut: dateDebut || undefined,
        dateFin: dateFin || undefined,
        estOccupe: true,
      });
      alert('Stage réservé avec succès !');
      onUpdate();
      onClose();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Erreur lors de la réservation');
    } finally {
      setIsReserving(false);
    }
  };

  const handleRelease = async () => {
    if (!isAuthenticated) {
      alert('Vous devez être connecté pour libérer un stage');
      return;
    }

    if (!confirm('Êtes-vous sûr de vouloir libérer cette entreprise ?')) {
      return;
    }

    try {
      // On devrait avoir l'ID du stage, mais comme on ne l'a pas ici,
      // on va créer un stage avec estOccupe = false
      await stagesAPI.createOrUpdate({
        entrepriseId: entreprise.id,
        estOccupe: false,
      });
      alert('Entreprise libérée avec succès !');
      onUpdate();
      onClose();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Erreur lors de la libération');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <div className="modal-body">
          <div className="modal-header">
            <h2>{entreprise.nom}</h2>
            <span className={`badge ${entreprise.estOccupe ? 'badge-red' : 'badge-green'}`}>
              {entreprise.estOccupe ? 'Occupée' : 'Disponible'}
            </span>
          </div>

          {entreprise.photo && (
            <div className="entreprise-photo">
              <img src={entreprise.photo} alt={entreprise.nom} />
            </div>
          )}

          <div className="entreprise-info">
            <div className="info-group">
              <h3>Coordonnées</h3>
              <p><strong>Adresse :</strong> {entreprise.adresse}</p>
              <p><strong>Ville :</strong> {entreprise.ville} - {entreprise.codePostal}</p>
              {entreprise.telephone && (
                <p><strong>Téléphone :</strong> <a href={`tel:${entreprise.telephone}`}>{entreprise.telephone}</a></p>
              )}
              {entreprise.email && (
                <p><strong>Email :</strong> <a href={`mailto:${entreprise.email}`}>{entreprise.email}</a></p>
              )}
              <p><strong>Filière :</strong> {entreprise.filiere.nom}</p>
            </div>

            {entreprise.description && (
              <div className="info-group">
                <h3>Description</h3>
                <p>{entreprise.description}</p>
              </div>
            )}

            {entreprise.estOccupe && (
              <div className="info-group stage-info">
                <h3>Informations sur le stage</h3>
                {entreprise.stagiaireNom && entreprise.stagiairePrenom && (
                  <p><strong>Stagiaire :</strong> {entreprise.stagiairePrenom} {entreprise.stagiaireNom}</p>
                )}
                {entreprise.dateDebut && entreprise.dateFin && (
                  <p><strong>Période :</strong> {new Date(entreprise.dateDebut).toLocaleDateString()} - {new Date(entreprise.dateFin).toLocaleDateString()}</p>
                )}
              </div>
            )}

            {isAuthenticated && !entreprise.estOccupe && (
              <div className="info-group reservation-form">
                <h3>Réserver ce stage</h3>
                <div className="form-group">
                  <label htmlFor="stagiaireNom">Nom du stagiaire</label>
                  <input
                    type="text"
                    id="stagiaireNom"
                    value={stagiaireNom}
                    onChange={(e) => setStagiaireNom(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="stagiairePrenom">Prénom du stagiaire</label>
                  <input
                    type="text"
                    id="stagiairePrenom"
                    value={stagiairePrenom}
                    onChange={(e) => setStagiairePrenom(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="dateDebut">Date de début</label>
                  <input
                    type="date"
                    id="dateDebut"
                    value={dateDebut}
                    onChange={(e) => setDateDebut(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="dateFin">Date de fin</label>
                  <input
                    type="date"
                    id="dateFin"
                    value={dateFin}
                    onChange={(e) => setDateFin(e.target.value)}
                  />
                </div>
                <button
                  onClick={handleReserve}
                  className="btn btn-primary"
                  disabled={isReserving}
                  type="button"
                >
                  {isReserving ? 'Réservation...' : 'Réserver'}
                </button>
              </div>
            )}

            {isAuthenticated && entreprise.estOccupe && (
              <div className="info-group">
                <button
                  onClick={handleRelease}
                  className="btn btn-danger"
                  type="button"
                >
                  Libérer cette entreprise
                </button>
              </div>
            )}

            {(onEdit || onDelete) && (
              <div className="modal-footer" style={{ marginTop: '20px' }}>
                {onEdit && (
                  <button
                    onClick={() => onEdit(entreprise)}
                    className="btn btn-secondary"
                    type="button"
                  >
                    ✏️ Modifier l'entreprise
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(entreprise.id)}
                    className="btn btn-danger"
                    type="button"
                  >
                    🗑️ Supprimer l'entreprise
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntrepriseModal;
