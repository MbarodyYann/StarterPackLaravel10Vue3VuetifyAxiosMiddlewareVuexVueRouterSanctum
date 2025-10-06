import { createRouter, createWebHistory } from 'vue-router';
import routes from './routes';
import { runMiddleware } from '../middleware';
import checkAuth from '../middleware/checkAuth';
import store from '../store';

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0 };
        }
    }
});

// Middleware global - s'exécute pour toutes les routes
router.beforeEach(async (to, from, next) => {
    // 1. Changer le titre de la page
    document.title = to.meta.title ? `${to.meta.title} - Mon App` : 'Mon App';

    // 2. Exécuter le middleware checkAuth (global)
    await checkAuth({ to, from, next: () => {}, store, router });

    // 3. Exécuter les middlewares spécifiques de la route
    runMiddleware(to, from, next, router);
});

// Guard après navigation (optionnel)
router.afterEach((to, from) => {
    // Vous pouvez ajouter des analytics ici par exemple
    // console.log(`Navigation de ${from.path} vers ${to.path}`);
});

export default router;
