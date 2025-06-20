import { ItinerarioService } from "../services/ItinerarioService";
import { ItinerariosView } from "../views/ItinerariosView";

export class ItinerarioController {
  static async mostrarDesdeOrigen(origen: string): Promise<void> {
    const lista = await ItinerarioService.cargarDesdeOrigen(origen);
    ItinerariosView.render(lista);
  }

  static mostrarInicio(): void {
    const app = document.getElementById("app");
    if (app) {
      app.innerHTML = `
        <h1>Bienvenido a la landing</h1>
        <p>Selecciona una sección del menú.</p>
      `;
    }
  }
}