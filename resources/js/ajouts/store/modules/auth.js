import axios from 'axios';

export default {
    namespaced: true,

    state: {
        user: JSON.parse(localStorage.getItem('user')) || null,
        isAuthenticated: !!localStorage.getItem('user'),
        loading: false,
        error: null
    },

    getters: {
        user: state => state.user,
        isAuthenticated: state => state.isAuthenticated,
        isLoading: state => state.loading,
        error: state => state.error,
        userName: state => state.user ? state.user.name : null,
        token: state => state.isAuthenticated // Pour compatibilité avec les middlewares
    },

    mutations: {
        SET_USER(state, user) {
            state.user = user;
            state.isAuthenticated = !!user;

            if (user) {
                localStorage.setItem('user', JSON.stringify(user));
            } else {
                localStorage.removeItem('user');
            }
        },

        SET_LOADING(state, loading) {
            state.loading = loading;
        },

        SET_ERROR(state, error) {
            state.error = error;
        },

        CLEAR_AUTH(state) {
            state.user = null;
            state.isAuthenticated = false;
            state.error = null;
            localStorage.removeItem('user');
        }
    },

    actions: {
        /**
         * Connexion de l'utilisateur
         */
        async login({ commit, dispatch }, credentials) {
            try {
                commit('SET_LOADING', true);
                commit('SET_ERROR', null);

                // Récupérer le token CSRF avant de se connecter (Laravel Sanctum)
                await axios.get('/sanctum/csrf-cookie');

                // Appel API de connexion
                const response = await axios.post('/login', credentials);

                commit('SET_USER', response.data.user);

                // Notification de succès
                dispatch('app/showSuccess', 'Connexion réussie !', { root: true });

                return response.data;
            } catch (error) {
                // Les erreurs sont déjà affichées par l'intercepteur axios
                commit('SET_ERROR', error.response?.data?.message || 'Erreur de connexion');
                throw error;
            } finally {
                commit('SET_LOADING', false);
            }
        },

        /**
         * Déconnexion de l'utilisateur
         */
        async logout({ commit, dispatch }) {
            try {
                commit('SET_LOADING', true);

                // Appel API de déconnexion
                try {
                    await axios.post('/logout');
                } catch (error) {
                    console.error('Erreur lors de la déconnexion API:', error);
                }

                commit('CLEAR_AUTH');
                dispatch('app/showSuccess', 'Déconnexion réussie', { root: true });

            } catch (error) {
                console.error('Erreur lors de la déconnexion:', error);
            } finally {
                commit('SET_LOADING', false);
            }
        },

        /**
         * Récupérer les informations de l'utilisateur connecté
         */
        async fetchUser({ commit }) {
            try {
                commit('SET_LOADING', true);

                // Sanctum gère l'authentification via cookies
                const response = await axios.get('/api/user');
                commit('SET_USER', response.data);

                return response.data;
            } catch (error) {
                // Si erreur 401, l'intercepteur déconnecte automatiquement
                commit('CLEAR_AUTH');
                throw error;
            } finally {
                commit('SET_LOADING', false);
            }
        },

        /**
         * Inscription d'un nouvel utilisateur
         */
        async register({ commit, dispatch }, userData) {
            try {
                commit('SET_LOADING', true);
                commit('SET_ERROR', null);

                // Récupérer le token CSRF
                await axios.get('/sanctum/csrf-cookie');

                // Les erreurs de validation (422) sont gérées par l'intercepteur
                const response = await axios.post('/register', userData);

                commit('SET_USER', response.data.user);

                dispatch('app/showSuccess', 'Inscription réussie !', { root: true });

                return response.data;
            } catch (error) {
                commit('SET_ERROR', error.response?.data?.message || 'Erreur lors de l\'inscription');
                throw error;
            } finally {
                commit('SET_LOADING', false);
            }
        },

        /**
         * Mettre à jour le profil de l'utilisateur
         */
        async updateProfile({ commit, dispatch }, userData) {
            try {
                commit('SET_LOADING', true);

                const response = await axios.put('/api/user/profile', userData);
                commit('SET_USER', response.data);

                dispatch('app/showSuccess', 'Profil mis à jour avec succès', { root: true });

                return response.data;
            } catch (error) {
                throw error;
            } finally {
                commit('SET_LOADING', false);
            }
        },

        /**
         * Changer le mot de passe
         */
        async changePassword({ dispatch }, passwords) {
            try {
                await axios.put('/api/user/password', passwords);

                dispatch('app/showSuccess', 'Mot de passe modifié avec succès', { root: true });
            } catch (error) {
                throw error;
            }
        },

        /**
         * Vérifier l'authentification
         */
        async checkAuth({ commit }) {
            try {
                const response = await axios.get('/api/check');

                if (response.data.authenticated && response.data.user) {
                    commit('SET_USER', response.data.user);
                } else {
                    commit('CLEAR_AUTH');
                }

                return response.data;
            } catch (error) {
                commit('CLEAR_AUTH');
                throw error;
            }
        }
    }
};
