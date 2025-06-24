import { ItinerarioService } from "../services/ItinerarioService";
import { ItinerariosView } from "../views/ItinerariosView";

export class ItinerarioController {
  static async mostrarDesdeOrigen(origen: string): Promise<void> {
    const app = document.getElementById("itinerarios");
    if (app) {
        app.classList.remove("hidden");
    }
    const lista = await ItinerarioService.cargarItinerarios(origen);
    ItinerariosView.render(lista);
    console.log("Itinerarios cargados:", lista);
  }

  static mostrarInicio(): void {
    const app = document.getElementById("itinerarios");
     console.log(document.getElementById("itinerarios"))
    if (app) {
      app.innerHTML = `
        Listado de itinerarios

      `;
    }
  }
}