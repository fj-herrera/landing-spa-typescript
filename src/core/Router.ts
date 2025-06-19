import { ItinerarioService } from "../services/ItinerarioService";
import { ItinerariosView } from "../views/ItinerariosView";

export class Router {
  static init(): void {
    window.addEventListener("DOMContentLoaded", this.ruta);
  }

  static async ruta(): Promise<void> {
    const params = new URLSearchParams(window.location.search);
    const origen = params.get("origen");

    if (origen) {
      const lista = await ItinerarioService.cargarDesdeOrigen(origen);
      ItinerariosView.render(lista);
    } else {
      const app = document.getElementById("app");
      if (app) {
        app.innerHTML = `
          <h1>Bienvenido a la landing</h1>
          <p>Selecciona una sección del menú.</p>
        `;
      }
    }
  }
}