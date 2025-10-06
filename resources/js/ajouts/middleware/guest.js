/**
 * Middleware Guest
 * Vérifie si l'utilisateur est NON authentifié
 * Redirige vers le dashboard si déjà authentifié
 * Utile pour les pages login, register, etc.
 */
export default function guest({ next, store }) {
    const isAuthenticated = store.getters['auth/isAuthenticated'];
    const user = store.getters['auth/user'];

    if (isAuthenticated && user) {
        store.dispatch('app/showInfo', 'Vous êtes déjà connecté');

        return next({
            name: 'dashboard' // ou 'home' selon la configuration
        });
    }

    return next();
}
