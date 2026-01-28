// import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import Highcharts from 'highcharts';
import HighchartsVue from 'highcharts-vue';



const app = createApp(App);
 app.use(HighchartsVue);
// app.use(HighchartsTree);
// app.use( HighchartsTreeGraph);
// app.use( HighchartsExporting);
// app.use( HighchartsAccessibility);
app.mount('#app')
