import api from './api';

/**
 * Récupère tous les logs existants via l'API REST.
 */
export const fetchAllLogs = async () => {
    try {
        const response = await api.get('/logs');
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la récupération des logs:", error);
        return [];
    }
};

/**
 * Récupère seulement les alertes existantes (si on veut les séparer du flux principal).
 */
export const fetchAlerts = async () => {
    try {
        // Endpoint créé dans le LogController mis à jour
        const response = await api.get('/logs/alerts'); 
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la récupération des alertes:", error);
        return [];
    }
};