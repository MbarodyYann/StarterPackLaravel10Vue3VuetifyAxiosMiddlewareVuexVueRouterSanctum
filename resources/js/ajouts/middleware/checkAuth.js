/**
 * Middleware CheckAuth (Global)
 * Vérifie l'état d'authentification à chaque navigation
 * Récupère les informations de l'utilisateur si un token existe
 * S'exécute pour toutes les routes de l'application
 */
export default async function checkAuth({ next, store }) {
    const isAuthenticated = store.getters['auth/isAuthenticated'];
    const user = store.getters['auth/user'];

    // Si l'utilisateur est marqué comme authentifié mais qu'on n'a pas ses infos
    if (isAuthenticated && !user) {
        try {
            // Tenter de récupérer les informations de l'utilisateur
            await store.dispatch('auth/fetchUser');
        } catch (error) {
            // Si la requête échoue (session expirée, token invalide, etc.)
            console.error('Erreur lors de la vérification de l\'authentification:', error);

            // Nettoyer l'état d'authentification
            store.commit('auth/CLEAR_AUTH');

            // Optionnel: afficher un message
            if (error.response?.status === 401) {
                store.dispatch('app/showError', 'Votre session a expiré. Veuillez vous reconnecter.');
            }
        }
    }

    // Si on a un utilisateur en localStorage mais pas vérifié avec le backend
    if (user && !store.state.auth.verified) {
        try {
            // Vérifier avec le backend que la session est toujours valide
            await store.dispatch('auth/checkAuth');
        } catch (error) {
            console.error('Session invalide:', error);
            store.commit('auth/CLEAR_AUTH');
        }
    }

    return next();
}
