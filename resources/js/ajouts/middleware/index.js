import store from '../store';

/**
 * Gestionnaire de middleware pour Vue Router
 * Permet d'exécuter plusieurs middlewares en séquence
 */
export function middlewarePipeline(context, middleware, index) {
    const nextMiddleware = middleware[index];

    if (!nextMiddleware) {
        return context.next;
    }

    return () => {
        const nextPipeline = middlewarePipeline(context, middleware, index + 1);
        nextMiddleware({ ...context, next: nextPipeline });
    };
}

/**
 * Exécute les middlewares pour une route
 * @param {Object} to - Route de destination
 * @param {Object} from - Route d'origine
 * @param {Function} next - Fonction next du router
 * @param {Object} router - Instance du router
 */
export function runMiddleware(to, from, next, router) {
    if (!to.meta.middleware) {
        return next();
    }

    const middleware = Array.isArray(to.meta.middleware)
        ? to.meta.middleware
        : [to.meta.middleware];

    const context = {
        to,
        from,
        next,
        router,
        store
    };

    return middleware[0]({
        ...context,
        next: middlewarePipeline(context, middleware, 1)
    });
}

/**
 * Helper pour combiner plusieurs middlewares
 * @param  {...Function} middlewares - Liste des middlewares
 * @returns {Array} Tableau de middlewares
 */
export function combineMiddleware(...middlewares) {
    return middlewares.flat();
}

export default {
    middlewarePipeline,
    runMiddleware,
    combineMiddleware
};
