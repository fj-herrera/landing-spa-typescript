import { App } from "./core/App.js";
import { ItinerarioService } from "./services/ItinerarioService.js";
import { OrigenService } from "./services/OrigenService.js";
import { MenuView } from "./views/MenuView.js";
import { Router } from "./core/Router.js";

// Inicializa el enrutador de la aplicación
Router.init();

// Llama al servicio OrigenService para cargar todos los orígenes disponibles
OrigenService.cargarTodos().then((origenes) => {
    console.log("Origenes:", origenes);
    // Renderizado del menu con oriigenes cargados
    MenuView.render(origenes);
});
// Lanza la aplicación.
App.start();

// Expone el servicio ItinerarioService en el objeto global window
(window as any).ItinerarioService = ItinerarioService;
