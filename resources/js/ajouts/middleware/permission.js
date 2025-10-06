/**
 * Middleware Permission
 * Vérifie si l'utilisateur a la permission requise
 * Utilisation: middleware: permission('edit-posts') ou middleware: permission(['edit-posts', 'delete-posts'])
 */
export default function permission(requiredPermissions) {
    return function({ next, store }) {
        const user = store.getters['auth/user'];

        if (!user) {
            store.dispatch('app/showError', 'Vous devez être connecté');
            return next({ name: 'login' });
        }

        const userPermissions = user.permissions || [];
        const permissions = Array.isArray(requiredPermissions)
            ? requiredPermissions
            : [requiredPermissions];

        // Vérifier si l'utilisateur a toutes les permissions requises
        const hasAllPermissions = permissions.every(permission =>
            userPermissions.includes(permission)
        );

        if (!hasAllPermissions) {
            store.dispatch('app/showError', 'Vous n\'avez pas les permissions nécessaires');
            return next({ name: 'dashboard' });
        }

        return next();
    };
}
