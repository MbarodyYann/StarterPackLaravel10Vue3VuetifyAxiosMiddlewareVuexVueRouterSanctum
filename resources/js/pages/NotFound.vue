<template>
    <v-container>
        <v-row justify="center" align="center" style="min-height: 60vh;">
            <v-col cols="12" md="6" class="text-center">
                <v-icon size="120" color="error">mdi-alert-circle</v-icon>
                <h1 class="text-h3 mt-4">404</h1>
                <p class="text-h5 mt-2">Page non trouvée</p>
                <v-btn color="primary" :to="{ name: 'home' }" class="mt-4">
                    Retour à l'accueil
                </v-btn>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
export default {
    name: 'NotFound'
}
</script>
