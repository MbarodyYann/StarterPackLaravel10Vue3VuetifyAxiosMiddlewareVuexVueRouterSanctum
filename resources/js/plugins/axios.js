import axios from 'axios';
import store from '../ajouts/store';
import router from '../ajouts/router';

/**
 * Configuration de base d'Axios
 */
// URL de base de l'API
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
axios.defaults.headers.common['Accept'] = 'application/json';
axios.defaults.headers.common['Content-Type'] = 'application/json';

// Pour Laravel Sanctum - s'assurer que les cookies sont envoyés
axios.defaults.withCredentials = true;
axios.defaults.withXSRFToken = true;

/**
 * Intercepteur de requêtes
 * Avec Sanctum, pas besoin d'ajouter manuellement le token
 * Les cookies de session gèrent l'authentification
 */
axios.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Intercepteur de réponses
 * Gère les erreurs HTTP et affiche les notifications
 */
axios.interceptors.response.use(
    (response) => {
        // Réponse réussie (2xx)
        return response;
    },
    (error) => {
        if (!error.response) {
            // Erreur réseau (pas de réponse du serveur)
            store.dispatch('app/showError', 'Erreur de connexion au serveur. Vérifiez votre connexion internet.');
            return Promise.reject(error);
        }

        const { status, data } = error.response;
        let message = data?.message || 'Une erreur est survenue';

        switch (status) {
            case 401:
                // Non authentifié
                message = data?.message || 'Votre session a expiré. Veuillez vous reconnecter.';
                store.dispatch('app/showError', message);

                // Déconnecter l'utilisateur
                store.commit('auth/CLEAR_AUTH');

                // Rediriger vers la page de connexion
                if (router.currentRoute.value.name !== 'login') {
                    router.push({
                        name: 'login',
                        query: { redirect: router.currentRoute.value.fullPath }
                    });
                }
                break;

            case 403:
                // Accès interdit
                message = data?.message || 'Vous n\'avez pas les permissions nécessaires pour effectuer cette action.';
                store.dispatch('app/showError', message);
                break;

            case 419:
                // Token CSRF expiré (Laravel)
                message = data?.message || 'La page a expiré. Veuillez rafraîchir et réessayer.';
                store.dispatch('app/showWarning', message);
                break;

            case 422:
                // Erreur de validation
                message = data?.message || 'Erreur de validation des données.';

                // Si des erreurs de validation détaillées existent
                if (data?.errors) {
                    const errors = Object.values(data.errors).flat();
                    message = errors[0] || message;
                }

                store.dispatch('app/showWarning', message);
                break;

            case 429:
                // Trop de requêtes
                message = data?.message || 'Trop de tentatives. Veuillez patienter quelques instants.';
                store.dispatch('app/showWarning', message);
                break;

            case 500:
                // Erreur serveur
                message = data?.message || 'Une erreur serveur est survenue. Veuillez réessayer plus tard.';
                store.dispatch('app/showError', message);

                // En développement, afficher plus de détails
                if (import.meta.env.DEV) {
                    console.error('Erreur 500:', data);
                }
                break;

            case 502:
            case 503:
            case 504:
                // Serveur indisponible
                message = 'Le serveur est temporairement indisponible. Veuillez réessayer dans quelques instants.';
                store.dispatch('app/showError', message);
                break;

            default:
                // Autres erreurs
                if (status >= 400 && status < 500) {
                    // Erreurs client (4xx)
                    store.dispatch('app/showWarning', message);
                } else if (status >= 500) {
                    // Erreurs serveur (5xx)
                    store.dispatch('app/showError', message);
                }
                break;
        }

        return Promise.reject(error);
    }
);

/**
 * Helper pour les requêtes avec gestion du loading
 */
export const apiRequest = async (requestFn, showLoading = true) => {
    try {
        if (showLoading) {
            store.dispatch('app/setLoading', true);
        }

        const response = await requestFn();

        return response;
    } catch (error) {
        throw error;
    } finally {
        if (showLoading) {
            store.dispatch('app/setLoading', false);
        }
    }
};

/**
 * Helpers de requêtes simplifiées
 */
export const api = {
    get: (url, config = {}) => apiRequest(() => axios.get(url, config)),
    post: (url, data = {}, config = {}) => apiRequest(() => axios.post(url, data, config)),
    put: (url, data = {}, config = {}) => apiRequest(() => axios.put(url, data, config)),
    patch: (url, data = {}, config = {}) => apiRequest(() => axios.patch(url, data, config)),
    delete: (url, config = {}) => apiRequest(() => axios.delete(url, config)),
};

export default axios;
