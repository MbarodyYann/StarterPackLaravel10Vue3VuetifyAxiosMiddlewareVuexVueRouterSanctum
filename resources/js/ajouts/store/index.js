import { createStore } from 'vuex';
import auth from './modules/auth';
import app from './modules/app';

const store = createStore({
    modules: {
        auth,
        app
    },

    // État global (non modulaire)
    state: {
        version: '1.0.0'
    },

    // Getters globaux
    getters: {
        appVersion: state => state.version
    },

    // Mutations globales
    mutations: {
        // Vos mutations globales ici
    },

    // Actions globales
    actions: {
        // Vos actions globales ici
    },

    // Mode strict en développement
    strict: import.meta.env.DEV
});

export default store;
