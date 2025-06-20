import { ItinerarioController } from "../controllers/ItinerarioController";

export class Router {
  static init(): void {
    window.addEventListener("DOMContentLoaded", this.ruta);
  }

  static async ruta(): Promise<void> {
    const params = new URLSearchParams(window.location.search);
    const origen = params.get("origen");

    if (origen) {
      await ItinerarioController.mostrarDesdeOrigen(origen);
    } else {
      ItinerarioController.mostrarInicio();
    }
  }
}