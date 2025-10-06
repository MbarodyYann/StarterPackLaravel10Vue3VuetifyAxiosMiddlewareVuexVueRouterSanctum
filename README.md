# 🚀 Laravel 10 + Vue.js 3 + Vuetify Starter Pack

Un starter pack complet et moderne pour démarrer rapidement vos projets web avec Laravel 10, Vue.js 3, Vuetify 3, Vue Router et Vuex.

## ✨ Fonctionnalités

### Backend (Laravel 10)
- ✅ **Laravel Sanctum** - Authentification SPA avec cookies
- ✅ **API RESTful** - Routes API organisées
- ✅ **Validation** - Validation des formulaires côté serveur
- ✅ **Gestion des erreurs** - Réponses JSON standardisées
- ✅ **CORS configuré** - Communication frontend/backend
- ✅ **Middlewares** - Protection des routes

### Frontend (Vue.js 3)
- ✅ **Vue 3 Composition API** - Code moderne et réactif
- ✅ **Vuetify 3** - Framework UI Material Design
- ✅ **Vue Router** - Navigation SPA avec middlewares
- ✅ **Vuex** - Gestion d'état centralisée
- ✅ **Axios** - Client HTTP avec intercepteurs
- ✅ **Système de notifications** - Snackbar global
- ✅ **Loading global** - Indicateur de chargement
- ✅ **Middlewares de navigation** - auth, guest, checkAuth

### Authentification
- ✅ Login
- ✅ Register
- ✅ Logout
- ✅ Session persistence
- ✅ Protection CSRF
- ✅ Rate limiting

## 📋 Prérequis

- PHP >= 8.1
- Composer
- Node.js >= 16.x
- NPM ou Yarn
- MySQL/PostgreSQL/SQLite

## 🛠️ Installation

### 1. Cloner le projet

```bash
git clone https://github.com/MbarodyYann/StarterPackLaravel10Vue3VuetifyAxiosMiddlewareVuexVueRouterSanctum.git
cd StarterPackLaravel10Vue3VuetifyAxiosMiddlewareVuexVueRouterSanctum
```

### 2. Installer les dépendances PHP

```bash
composer install
```

### 3. Installer les dépendances JavaScript

```bash
npm install
```

### 4. Configuration de l'environnement

Copier le fichier `.env.example` :

```bash
cp .env.example .env
```

Générer la clé d'application :

```bash
php artisan key:generate
```

### 5. Configurer le fichier `.env`

Modifiez ces variables dans votre fichier `.env` :

```env
# Application
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:5173

# Base de données
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=votre_base
DB_USERNAME=votre_user
DB_PASSWORD=votre_password

# Sanctum
SANCTUM_STATEFUL_DOMAINS=localhost:5173,localhost:8000,127.0.0.1:8000,127.0.0.1:5173

# Sessions
SESSION_DRIVER=cookie
SESSION_LIFETIME=120
SESSION_SECURE_COOKIE=false
SESSION_SAME_SITE=lax
# SESSION_DOMAIN= (laisser commenté en développement local)

# Vite (Frontend)
VITE_API_URL=http://localhost:8000
VITE_APP_URL=http://localhost:5173
```

### 6. Créer la base de données

Créez une base de données MySQL/PostgreSQL et configurez-la dans le `.env`.

### 7. Exécuter les migrations

```bash
php artisan migrate
```

### 8. Publier la configuration Sanctum

```bash
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

### 9. Nettoyer le cache

```bash
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

## 🚀 Démarrage

### Lancer le serveur Laravel

Dans un terminal :

```bash
php artisan serve
```

Le backend sera accessible sur : `http://localhost:8000`

### Lancer le serveur de développement Vite

Dans un autre terminal :

```bash
npm run dev
```

Le frontend sera accessible sur : `http://localhost:5173`

## 📁 Structure du projet

```
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Auth/
│   │   │       └── AuthController.php
│   │   └── Middleware/
│   └── Models/
│       └── User.php
├── resources/
│   ├── js/
│   │   ├── ajouts/
│   │   │   ├── middleware/
│   │   │   │   ├── auth.js
│   │   │   │   ├── guest.js
│   │   │   │   ├── checkAuth.js
│   │   │   │   ├── role.js
│   │   │   │   ├── permission.js
│   │   │   │   └── index.js
│   │   │   ├── router/
│   │   │   │   ├── index.js
│   │   │   │   └── routes.js
│   │   │   └── store/
│   │   │       ├── index.js
│   │   │       └── modules/
│   │   │           ├── app.js
│   │   │           └── auth.js
│   │   ├── pages/
│   │   │   ├── Home.vue
│   │   │   ├── About.vue
│   │   │   ├── Dashboard.vue
│   │   │   ├── Profile.vue
│   │   │   ├── Admin.vue
│   │   │   ├── NotFound.vue
│   │   │   └── auth/
│   │   │       ├── Login.vue
│   │   │       └── Register.vue
│   │   ├── plugins/
│   │   │   ├── axios.js
│   │   │   └── vuetify.js
│   │   ├── AppComponent.vue
│   │   ├── app.js
│   │   └── bootstrap.js
│   └── views/
│       └── welcome.blade.php
├── routes/
│   ├── api.php
│   └── web.php
├── .env
├── package.json
└── vite.config.js
```

## 🔐 API Endpoints

### Authentification (Non protégé)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/register` | Inscription |
| POST | `/login` | Connexion |
| POST | `/logout` | Déconnexion |
| GET | `/sanctum/csrf-cookie` | Récupérer le token CSRF |

### API Protégée (auth:sanctum)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/user` | Récupérer l'utilisateur connecté |
| GET | `/api/check` | Vérifier l'authentification |

## 🎨 Pages disponibles

| Route | Composant | Middleware | Description |
|-------|-----------|-----------|-------------|
| `/` | Home.vue | guest | Page d'accueil |
| `/about` | About.vue | - | À propos |
| `/login` | Login.vue | guest | Connexion |
| `/register` | Register.vue | guest | Inscription |
| `/dashboard` | Dashboard.vue | auth | Tableau de bord |
| `/profile` | Profile.vue | auth | Profil utilisateur |
| `/admin` | Admin.vue | auth | Administration |

## 🛡️ Middlewares

### Backend (Laravel)
- `auth:sanctum` - Vérifie l'authentification via Sanctum
- `guest` - Accessible uniquement aux non-authentifiés

### Frontend (Vue Router)
- `auth` - Redirige vers login si non authentifié
- `guest` - Redirige vers dashboard si déjà authentifié
- `checkAuth` - Vérifie la session à chaque navigation
- `role` - Vérifie le rôle de l'utilisateur (à implémenter)
- `permission` - Vérifie les permissions (à implémenter)

## 🎯 Vuex Store

### Module `app`
- `drawer` - État du menu latéral
- `snackbar` - Notifications globales
- `loading` - Indicateur de chargement
- `theme` - Thème (light/dark)
- `locale` - Langue de l'application

### Module `auth`
- `user` - Utilisateur connecté
- `isAuthenticated` - État d'authentification
- `loading` - Chargement des requêtes auth
- `error` - Erreurs d'authentification

## 📦 Technologies utilisées

### Backend
- [Laravel 10](https://laravel.com)
- [Laravel Sanctum](https://laravel.com/docs/10.x/sanctum)

### Frontend
- [Vue.js 3](https://vuejs.org)
- [Vuetify 3](https://vuetifyjs.com)
- [Vue Router 4](https://router.vuejs.org)
- [Vuex 4](https://vuex.vuejs.org)
- [Axios](https://axios-http.com)
- [Vite](https://vitejs.dev)

## 🔧 Scripts disponibles

### Backend
```bash
php artisan serve          # Démarrer le serveur
php artisan migrate        # Exécuter les migrations
php artisan migrate:fresh  # Réinitialiser la BDD
php artisan db:seed        # Exécuter les seeders
php artisan route:list     # Lister les routes
```

### Frontend
```bash
npm run dev         # Démarrer le serveur de développement
npm run build       # Build de production
npm run preview     # Prévisualiser le build
```

## 🐛 Résolution de problèmes

### Erreur CSRF token mismatch

1. Vérifiez que `SESSION_DOMAIN` est commenté dans `.env`
2. Nettoyez le cache : `php artisan config:clear`
3. Redémarrez les serveurs

### Les cookies ne sont pas envoyés

1. Vérifiez `withCredentials: true` dans axios
2. Vérifiez `supports_credentials: true` dans `config/cors.php`
3. Utilisez toujours `localhost` (pas `127.0.0.1`) ou inversement

### Erreur 419 - Page expired

1. Récupérez le token CSRF avant le login : `axios.get('/sanctum/csrf-cookie')`
2. Vérifiez que `withXSRFToken: true` dans axios

## 📝 TODO / Améliorations futures

- [ ] Page Register complète
- [ ] Page Profile avec édition
- [ ] Système de rôles et permissions
- [ ] Upload d'avatar
- [ ] Vérification d'email
- [ ] Réinitialisation de mot de passe
- [ ] Two-Factor Authentication
- [ ] Tests unitaires et fonctionnels
- [ ] Internationalisation (i18n)
- [ ] Mode dark/light complet

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍💻 Auteur

Yaya Niang - [@MbarodyYann](https://github.com/MbarodyYann)

## 🙏 Remerciements

- Laravel Team
- Vue.js Team
- Vuetify Team
- Communauté Open Source

---

⭐ N'oubliez pas de mettre une étoile si ce projet vous a aidé !