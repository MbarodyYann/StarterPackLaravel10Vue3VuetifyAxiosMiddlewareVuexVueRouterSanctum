import './bootstrap';
import { createApp } from 'vue';
import vuetify from './plugins/vuetify';
import router from './ajouts/router';
import store from './ajouts/store';
import './plugins/axios'; // Import de la configuration axios

// Composant principal
import App from './AppComponent.vue';

const app = createApp(App);

app.use(vuetify);
app.use(router);
app.use(store);

app.mount('#app');
