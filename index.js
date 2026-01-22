import { registerRootComponent } from 'expo';
import App from './App.js';

// Esto asegura que la app corra correctamente en Expo Go y en builds nativos
registerRootComponent(App);