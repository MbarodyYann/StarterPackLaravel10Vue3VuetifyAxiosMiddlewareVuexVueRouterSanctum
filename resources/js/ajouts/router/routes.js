// Importer les middlewares
import auth from '../middleware/auth';
import guest from '../middleware/guest';

// Importer vos composants/pages
const Home = () => import('../../pages/Home.vue');
const About = () => import('../../pages/About.vue');
const Login = () => import('../../pages/auth/Login.vue');
const Register = () => import('../../pages/auth/Register.vue');
const Dashboard = () => import('../../pages/Dashboard.vue');
const Profile = () => import('../../pages/Profile.vue');
const NotFound = () => import('../../pages/NotFound.vue');

const routes = [
    {
        path: '/',
        name: 'home',
        component: Home,
        meta: {
            title: 'Accueil',
            middleware: guest
            // Pas de middleware = accessible à tous
        }
    },
    {
        path: '/about',
        name: 'about',
        component: About,
        meta: {
            title: 'À propos'
        }
    },

    // Routes pour les invités uniquement (non authentifiés)
    {
        path: '/login',
        name: 'login',
        component: Login,
        meta: {
            title: 'Connexion',
            middleware: guest // Redirige si déjà connecté
        }
    },
    {
        path: '/register',
        name: 'register',
        component: Register,
        meta: {
            title: 'Inscription',
            middleware: guest
        }
    },

    // Routes protégées (nécessitent une authentification)
    {
        path: '/dashboard',
        name: 'dashboard',
        component: Dashboard,
        meta: {
            title: 'Tableau de bord',
            middleware: auth // Nécessite authentification
        }
    },
    {
        path: '/profile',
        name: 'profile',
        component: Profile,
        meta: {
            title: 'Mon profil',
            middleware: auth
        }
    },

    // Exemple avec plusieurs middlewares
    {
        path: '/admin',
        name: 'admin',
        component: () => import('../../pages/Admin.vue'),
        meta: {
            title: 'Administration',
            middleware: [auth] // Vous pouvez ajouter d'autres middlewares ici
        }
    },

    // Route 404
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: NotFound,
        meta: {
            title: 'Page non trouvée'
        }
    }
];

export default routes;
