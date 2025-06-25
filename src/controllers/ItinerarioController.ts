import { ItinerarioService } from "../services/ItinerarioService";
import { ItinerariosView } from "../views/ItinerariosView";

// Define la clase controladora del módulo de itinerarios
export class ItinerarioController {

  // Método estático asincrónico que muestra los itinerarios de un origen concreto
  static async mostrarDesdeOrigen(origen: string): Promise<void> {
    // Selecciona el contenedor y si existe le quita la class hidden
    const app = document.getElementById("itinerarios");
    if (app) {
        app.classList.remove("hidden");
    }

    // Carga la lista de itinerarios desde el servicio, según el origen pasado
    const lista = await ItinerarioService.cargarItinerarios(origen);
    // Renderiza los itinerarios usando la vista
    ItinerariosView.render(lista);
    console.log("Itinerarios cargados:", lista);
  }

  // Método estático para mostrar el estado inicial del contenedor de itinerarios
  static mostrarInicio(): void {

    // Selecciona el contenedor y si existe cambia su contenido
    const app = document.getElementById("itinerarios");
    if (app) {
      app.innerHTML = `
        Listado de itinerarios

      `;
    }
  }
}