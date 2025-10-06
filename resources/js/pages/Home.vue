<template>
    <v-container>
        <v-row>
            <v-col cols="12">
                <h1>Bienvenue sur la page d'accueil</h1>
                <p>Ceci est un exemple d'utilisation de Vuex</p>
            </v-col>
        </v-row>

        <v-row>
            <v-col cols="12" md="6">
                <v-card>
                    <v-card-title>Test des notifications</v-card-title>
                    <v-card-text>
                        <v-btn color="success" @click="showSuccessMessage" class="ma-2">
                            Notification Success
                        </v-btn>
                        <v-btn color="error" @click="showErrorMessage" class="ma-2">
                            Notification Error
                        </v-btn>
                        <v-btn color="info" @click="showInfoMessage" class="ma-2">
                            Notification Info
                        </v-btn>
                        <v-btn color="warning" @click="showWarningMessage" class="ma-2">
                            Notification Warning
                        </v-btn>
                    </v-card-text>
                </v-card>
            </v-col>

            <v-col cols="12" md="6">
                <v-card>
                    <v-card-title>État de l'application</v-card-title>
                    <v-card-text>
                        <p><strong>Thème:</strong> {{ theme }}</p>
                        <p><strong>Locale:</strong> {{ locale }}</p>
                        <p><strong>Version:</strong> {{ appVersion }}</p>
                        <p><strong>Authentifié:</strong> {{ isAuthenticated ? 'Oui' : 'Non' }}</p>
                        <p v-if="userName"><strong>Utilisateur:</strong> {{ userName }}</p>
                    </v-card-text>
                    <v-card-actions>
                        <v-btn @click="testLoading">Test Loading</v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';

export default {
    name: 'Home',
    setup() {
        const store = useStore();

        // Computed properties depuis le store
        const theme = computed(() => store.getters['app/theme']);
        const locale = computed(() => store.getters['app/locale']);
        const appVersion = computed(() => store.getters.appVersion);
        const isAuthenticated = computed(() => store.getters['auth/isAuthenticated']);
        const userName = computed(() => store.getters['auth/userName']);

        // Méthodes
        const showSuccessMessage = () => {
            store.dispatch('app/showSuccess', 'Opération réussie !');
        };

        const showErrorMessage = () => {
            store.dispatch('app/showError', 'Une erreur est survenue !');
        };

        const showInfoMessage = () => {
            store.dispatch('app/showInfo', 'Information importante !');
        };

        const showWarningMessage = () => {
            store.dispatch('app/showWarning', 'Attention, avertissement !');
        };

        const testLoading = async () => {
            store.dispatch('app/setLoading', true);

            // Simulation d'un appel API
            await new Promise(resolve => setTimeout(resolve, 2000));

            store.dispatch('app/setLoading', false);
            store.dispatch('app/showSuccess', 'Chargement terminé !');
        };

        return {
            theme,
            locale,
            appVersion,
            isAuthenticated,
            userName,
            showSuccessMessage,
            showErrorMessage,
            showInfoMessage,
            showWarningMessage,
            testLoading
        };
    }
}
</script>
