/**
 * Middleware Role
 * Vérifie si l'utilisateur a le rôle requis
 * Utilisation: middleware: role('admin') ou middleware: role(['admin', 'moderator'])
 */
export default function role(allowedRoles) {
    return function({ next, store }) {
        const user = store.getters['auth/user'];

        if (!user) {
            store.dispatch('app/showError', 'Vous devez être connecté');
            return next({ name: 'login' });
        }

        const userRole = user.role || user.roles; // Selon votre structure
        const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

        // Vérifier si l'utilisateur a un des rôles autorisés
        const hasRole = Array.isArray(userRole)
            ? userRole.some(r => roles.includes(r))
            : roles.includes(userRole);

        if (!hasRole) {
            store.dispatch('app/showError', 'Vous n\'avez pas les permissions nécessaires');
            return next({ name: 'dashboard' });
        }

        return next();
    };
}
