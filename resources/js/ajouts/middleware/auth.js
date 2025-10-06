/**
 * Middleware Auth
 * Vérifie si l'utilisateur est authentifié
 * Redirige vers la page de connexion si non authentifié
 */
export default function auth({ next, store, to }) {
    const isAuthenticated = store.getters['auth/isAuthenticated'];
    const user = store.getters['auth/user'];

    if (!isAuthenticated || !user) {
        // Sauvegarder l'URL demandée pour redirection après connexion
        const redirectPath = to.fullPath;

        store.dispatch('app/showWarning', 'Vous devez être connecté pour accéder à cette page');

        return next({
            name: 'login',
            query: { redirect: redirectPath }
        });
    }

    return next();
}
