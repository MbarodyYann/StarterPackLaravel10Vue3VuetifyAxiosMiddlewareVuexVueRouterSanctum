<template>
    <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
            <v-col cols="12" sm="8" md="4">
                <v-card elevation="12">
                    <v-card-title class="text-h5 text-center py-5">
                        Connexion
                    </v-card-title>

                    <v-card-text>
                        <v-form @submit.prevent="handleLogin" ref="form">
                            <v-text-field
                                v-model="credentials.email"
                                label="Email"
                                type="email"
                                prepend-inner-icon="mdi-email"
                                :rules="emailRules"
                                required
                                variant="outlined"
                                class="mb-3"
                            ></v-text-field>

                            <v-text-field
                                v-model="credentials.password"
                                label="Mot de passe"
                                :type="showPassword ? 'text' : 'password'"
                                prepend-inner-icon="mdi-lock"
                                :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                                @click:append-inner="showPassword = !showPassword"
                                :rules="passwordRules"
                                required
                                variant="outlined"
                            ></v-text-field>

                            <v-checkbox
                                v-model="credentials.remember"
                                label="Se souvenir de moi"
                                color="primary"
                            ></v-checkbox>

                            <v-alert
                                v-if="error"
                                type="error"
                                variant="tonal"
                                class="mb-3"
                            >
                                {{ error }}
                            </v-alert>

                            <v-btn
                                type="submit"
                                color="primary"
                                block
                                size="large"
                                :loading="loading"
                                class="mb-3"
                            >
                                Se connecter
                            </v-btn>

                            <div class="text-center">
                                <router-link :to="{ name: 'register' }" class="text-decoration-none">
                                    Pas encore de compte ? S'inscrire
                                </router-link>
                            </div>
                        </v-form>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter, useRoute } from 'vue-router';

export default {
    name: 'Login',
    setup() {
        const store = useStore();
        const router = useRouter();
        const route = useRoute();

        const form = ref(null);
        const showPassword = ref(false);
        const credentials = ref({
            email: '',
            password: '',
            remember: false
        });

        const loading = computed(() => store.getters['auth/isLoading']);
        const error = computed(() => store.getters['auth/error']);

        const emailRules = [
            v => !!v || 'L\'email est requis',
            v => /.+@.+\..+/.test(v) || 'L\'email doit être valide'
        ];

        const passwordRules = [
            v => !!v || 'Le mot de passe est requis',
            v => v.length >= 6 || 'Le mot de passe doit contenir au moins 6 caractères'
        ];

        const handleLogin = async () => {
            const { valid } = await form.value.validate();

            if (!valid) return;

            try {
                await store.dispatch('auth/login', credentials.value);

                store.dispatch('app/showSuccess', 'Connexion réussie !');

                // Rediriger vers la page demandée ou le dashboard
                const redirect = route.query.redirect || '/dashboard';
                router.push(redirect);
            } catch (error) {
                console.error('Erreur de connexion:', error);
            }
        };

        return {
            form,
            showPassword,
            credentials,
            loading,
            error,
            emailRules,
            passwordRules,
            handleLogin
        };
    }
}
</script>
