import { ItinerarioService } from "../services/ItinerarioService";
import { ItinerariosView } from "../views/ItinerariosView";
import { DestacadoView } from "../views/DestacadoView";
import { FooterView } from "../views/FooterView";
import { OrigenService } from "../services/OrigenService";

import {
  DESTACADO_PORTADA,
  MODO_PORTADA,
  ALTO_PORTADA
} from "../config/config";

import {
  DESTACADO_ITINERARIO,
  MODO_ITINERARIO,
  ALTO_ITINERARIO
} from "../config/config";

// Define la clase controladora del módulo de itinerarios
export class ItinerarioController {
  
  // Método estático asincrónico que muestra los itinerarios de un origen concreto
static async mostrarDesdeOrigen(origen: string): Promise<void> {
    const main = document.getElementById("post-header");
    if (main) {
      main.classList.remove("inicio");
      main.classList.add("itinerarios");
    }

    DestacadoView.render(DESTACADO_ITINERARIO, MODO_ITINERARIO, ALTO_ITINERARIO);
      // Selecciona el contenedor y si existe le quita la class hidden
      const app = document.getElementById("itinerarios");
      if (app) {
          app.classList.remove("hidden");
      }

      // Carga la lista de itinerarios desde el servicio, según el origen pasado
      const lista = await ItinerarioService.cargarItinerarios(origen);
      
      // Cambia el bloque del legal segun la version
      const origenes = await OrigenService.cargarTodos();
      const origenActual = origenes.find(o => o.id === origen);
      const versionLegal = origenActual?.vLegal || "v1";
      // Renderiza el footer usando la vista
      FooterView.mostrar(versionLegal);   

      // Renderiza los itinerarios usando la vista
      ItinerariosView.render(lista);
      console.log("Itinerarios cargados:", lista);
    }

  // Método estático para mostrar el estado inicial del contenedor de itinerarios
  static mostrarInicio(): void {

    const main = document.getElementById("post-header");
    if (main) {
      main.classList.remove("itinerarios");
      main.classList.add("inicio");
    }
    FooterView.ocultar();
    DestacadoView.render(DESTACADO_PORTADA, MODO_PORTADA, ALTO_PORTADA);
    // Selecciona el contenedor y si existe cambia su contenido
    const app = document.getElementById("itinerarios");
    if (app) {
      app.innerHTML = `
        Listado de itinerarios

      `;
    }
  }
}