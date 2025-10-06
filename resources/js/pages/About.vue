<template>
    <v-container>
        <v-row>
            <v-col cols="12">
                <v-card>
                    <v-card-title class="text-h4">
                        À propos
                    </v-card-title>
                    <v-card-text>
                        <p>Cette page contient des informations sur l'application.</p>
                        <v-btn color="primary" :to="{ name: 'home' }">
                            Retour à l'accueil
                        </v-btn>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
export default {
    name: 'About'
}
</script>
