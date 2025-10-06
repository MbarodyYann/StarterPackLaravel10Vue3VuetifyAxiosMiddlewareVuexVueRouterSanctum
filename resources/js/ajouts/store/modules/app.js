export default {
    namespaced: true,

    state: {
        drawer: true,
        snackbar: {
            show: false,
            message: '',
            color: 'success',
            timeout: 3000
        },
        loading: false,
        theme: localStorage.getItem('theme') || 'light',
        locale: localStorage.getItem('locale') || 'fr'
    },

    getters: {
        drawer: state => state.drawer,
        snackbar: state => state.snackbar,
        isLoading: state => state.loading,
        theme: state => state.theme,
        locale: state => state.locale,
        isDarkTheme: state => state.theme === 'dark'
    },

    mutations: {
        TOGGLE_DRAWER(state) {
            state.drawer = !state.drawer;
        },

        SET_DRAWER(state, value) {
            state.drawer = value;
        },

        SHOW_SNACKBAR(state, { message, color = 'success', timeout = 3000 }) {
            state.snackbar = {
                show: true,
                message,
                color,
                timeout
            };
        },

        HIDE_SNACKBAR(state) {
            state.snackbar.show = false;
        },

        SET_LOADING(state, loading) {
            state.loading = loading;
        },

        SET_THEME(state, theme) {
            state.theme = theme;
            localStorage.setItem('theme', theme);
        },

        TOGGLE_THEME(state) {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', state.theme);
        },

        SET_LOCALE(state, locale) {
            state.locale = locale;
            localStorage.setItem('locale', locale);
        }
    },

    actions: {
        toggleDrawer({ commit }) {
            commit('TOGGLE_DRAWER');
        },

        setDrawer({ commit }, value) {
            commit('SET_DRAWER', value);
        },

        showSnackbar({ commit }, payload) {
            commit('SHOW_SNACKBAR', payload);
        },

        hideSnackbar({ commit }) {
            commit('HIDE_SNACKBAR');
        },

        showSuccess({ commit }, message) {
            commit('SHOW_SNACKBAR', { message, color: 'success' });
        },

        showError({ commit }, message) {
            commit('SHOW_SNACKBAR', { message, color: 'error', timeout: 5000 });
        },

        showInfo({ commit }, message) {
            commit('SHOW_SNACKBAR', { message, color: 'info' });
        },

        showWarning({ commit }, message) {
            commit('SHOW_SNACKBAR', { message, color: 'warning' });
        },

        setLoading({ commit }, loading) {
            commit('SET_LOADING', loading);
        },

        setTheme({ commit }, theme) {
            commit('SET_THEME', theme);
        },

        toggleTheme({ commit }) {
            commit('TOGGLE_THEME');
        },

        setLocale({ commit }, locale) {
            commit('SET_LOCALE', locale);
        }
    }
};
