import { App } from "./core/App.js";
import { ItinerarioService } from "./services/ItinerarioService.js";
import { OrigenService } from "./services/OrigenService.js";
import { MenuView } from "./views/MenuView.js";
import { Router } from "./core/Router.js";

// Espera a que el DOM esté completamente cargado antes de inicializar el enrutador
document.addEventListener("DOMContentLoaded", () => {
    Router.init();
});

/* Depuracion pòr consola de lso itinerarios */ 

// Llama al servicio OrigenService para cargar todos los orígenes disponibles
// OrigenService.cargarTodos().then((origenes) => {
//     console.log("Origenes:", origenes);
// });

// Lanza la aplicación.
App.start();

// Expone el servicio ItinerarioService en el objeto global window
(window as any).ItinerarioService = ItinerarioService;
