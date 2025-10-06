<template>
    <v-app>
        <v-app-bar color="primary" dark>
            <v-app-bar-nav-icon @click="toggleDrawer"></v-app-bar-nav-icon>
            <v-app-bar-title>Mon Application</v-app-bar-title>
            <v-spacer></v-spacer>

            <!-- Bouton pour changer de thème -->
            <v-btn icon @click="toggleTheme">
                <v-icon>{{ isDarkTheme ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
            </v-btn>

            <v-btn :to="{ name: 'home' }" text>
                <v-icon left>mdi-home</v-icon>
                Accueil
            </v-btn>
            <v-btn :to="{ name: 'about' }" text>
                <v-icon left>mdi-information</v-icon>
                À propos
            </v-btn>

            <v-btn :to="{ name: 'login' }" text>
                <v-icon left>mdi-information</v-icon>
                Login
            </v-btn>

            <!-- Affichage utilisateur si authentifié -->
            <template v-if="isAuthenticated">
                <v-btn text>
                    <v-icon left>mdi-account</v-icon>
                    {{ userName }}
                </v-btn>
                <v-btn icon @click="logout">
                    <v-icon>mdi-logout</v-icon>
                </v-btn>
            </template>
        </v-app-bar>

        <!-- Navigation Drawer optionnel -->
        <v-navigation-drawer v-model="drawer" app>
            <v-list>
                <v-list-item :to="{ name: 'home' }" prepend-icon="mdi-home" title="Accueil"></v-list-item>
                <v-list-item :to="{ name: 'about' }" prepend-icon="mdi-information" title="À propos"></v-list-item>
                <v-list-item :to="{ name: 'login' }" prepend-icon="mdi-information" title="Login"></v-list-item>
            </v-list>
        </v-navigation-drawer>

        <v-main>
            <!-- Loading overlay global -->
            <v-overlay :model-value="isLoading" class="align-center justify-center">
                <v-progress-circular indeterminate size="64"></v-progress-circular>
            </v-overlay>

            <router-view></router-view>
        </v-main>

        <!-- Snackbar global pour les notifications -->
        <v-snackbar
            v-model="snackbar.show"
            :color="snackbar.color"
            :timeout="snackbar.timeout"
            location="top right"
        >
            {{ snackbar.message }}
            <template v-slot:actions>
                <v-btn variant="text" @click="hideSnackbar">
                    Fermer
                </v-btn>
            </template>
        </v-snackbar>
    </v-app>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';

export default {
    name: 'App',
    setup() {
        const store = useStore();

        // Getters du store
        const drawer = computed({
            get: () => store.getters['app/drawer'],
            set: (val) => store.dispatch('app/setDrawer', val)
        });

        const snackbar = computed(() => store.getters['app/snackbar']);
        const isLoading = computed(() => store.getters['app/isLoading']);
        const isDarkTheme = computed(() => store.getters['app/isDarkTheme']);
        const isAuthenticated = computed(() => store.getters['auth/isAuthenticated']);
        const userName = computed(() => store.getters['auth/userName']);

        // Actions
        const toggleDrawer = () => store.dispatch('app/toggleDrawer');
        const toggleTheme = () => store.dispatch('app/toggleTheme');
        const hideSnackbar = () => store.dispatch('app/hideSnackbar');
        const logout = () => store.dispatch('auth/logout');

        return {
            drawer,
            snackbar,
            isLoading,
            isDarkTheme,
            isAuthenticated,
            userName,
            toggleDrawer,
            toggleTheme,
            hideSnackbar,
            logout
        };
    }
}
</script>
