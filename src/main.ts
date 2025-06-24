import { App } from "./core/App.js";
import { ItinerarioService } from "./services/ItinerarioService.js";
import { OrigenService } from "./services/OrigenService.js";
import { MenuView } from "./views/MenuView.js";
import { Router } from './core/Router.js';

Router.init();


OrigenService.cargarTodos().then(origenes => {
   console.log("Origenes:", origenes); 
  MenuView.render(origenes);
});

App.start();
(window as any).ItinerarioService = ItinerarioService;
