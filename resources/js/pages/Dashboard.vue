<template>
    <v-container>
        <v-row>
            <v-col cols="12">
                <h1>Tableau de bord</h1>
                <p class="text-subtitle-1">Bienvenue, {{ userName }} !</p>
            </v-col>
        </v-row>

        <v-row>
            <v-col cols="12" md="4">
                <v-card color="primary" dark>
                    <v-card-title>
                        <v-icon left>mdi-account</v-icon>
                        Profil
                    </v-card-title>
                    <v-card-text>
                        <p><strong>Email:</strong> {{ user?.email }}</p>
                        <p><strong>Rôle:</strong> {{ user?.role || 'Utilisateur' }}</p>
                    </v-card-text>
                    <v-card-actions>
                        <v-btn :to="{ name: 'profile' }" variant="text">
                            Voir le profil
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>

            <v-col cols="12" md="4">
                <v-card color="success" dark>
                    <v-card-title>
                        <v-icon left>mdi-chart-line</v-icon>
                        Statistiques
                    </v-card-title>
                    <v-card-text>
                        <p class="text-h4">42</p>
                        <p>Éléments actifs</p>
                    </v-card-text>
                </v-card>
            </v-col>

            <v-col cols="12" md="4">
                <v-card color="info" dark>
                    <v-card-title>
                        <v-icon left>mdi-bell</v-icon>
                        Notifications
                    </v-card-title>
                    <v-card-text>
                        <p class="text-h4">5</p>
                        <p>Nouvelles notifications</p>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>

        <v-row>
            <v-col cols="12">
                <v-card>
                    <v-card-title>Actions rapides</v-card-title>
                    <v-card-text>
                        <v-btn color="primary" class="ma-2">
                            <v-icon left>mdi-plus</v-icon>
                            Nouveau
                        </v-btn>
                        <v-btn color="secondary" class="ma-2">
                            <v-icon left>mdi-cog</v-icon>
                            Paramètres
                        </v-btn>
                        <v-btn color="error" class="ma-2" @click="handleLogout">
                            <v-icon left>mdi-logout</v-icon>
                            Déconnexion
                        </v-btn>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

export default {
    name: 'Dashboard',
    setup() {
        const store = useStore();
        const router = useRouter();

        const user = computed(() => store.getters['auth/user']);
        const userName = computed(() => store.getters['auth/userName']);

        const handleLogout = async () => {
            try {
                await store.dispatch('auth/logout');
                store.dispatch('app/showSuccess', 'Déconnexion réussie');
                router.push({ name: 'home' });
            } catch (error) {
                console.error('Erreur lors de la déconnexion:', error);
            }
        };

        return {
            user,
            userName,
            handleLogout
        };
    }
}
</script>
