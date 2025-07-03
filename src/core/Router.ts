// Este archivo define el enrutador principal de la SPA, encargado de gestionar las rutas basadas en el hash de la URL.
// Controla qué vista se muestra y actualiza el estado de la aplicación sin recargar la página, facilitando una navegación fluida.

import { Controller } from "../controllers/ItinerarioController";
import { Header } from "../components/Header";

let lastHash = "";

export function actualizarEstiloMenu(vista: "inicio" | "itinerarios"): void {
  const menuWrapper = document.getElementById("menu-wrapper");
  if (!menuWrapper) return;
  menuWrapper.className = vista === "itinerarios" ? "menu-origen" : "menu-inicio";
}

export class Router {
   static init(): void {

    console.clear();
    const currentHash = location.hash;
    if (!location.hash) {
        location.hash = "#/inicio";
        // No llamamos directamente a ruta(), el cambio de hash dispara el evento
        return;
    }

    window.addEventListener("hashchange", () => {
        this.ruta().catch(console.error);
    });

    // Si ya había hash, ejecutamos manualmente
    this.ruta().catch(console.error);
}   

    static async ruta(): Promise<void> {

        console.clear(); // Limpia la consola en cada cambio de ruta
        const currentHash = location.hash;

        // Si la ruta no ha cambiado, no hacer nada
        if (currentHash === lastHash) {
            return;
        }

        // Guardamos el nuevo hash
        lastHash = currentHash;

        // Extraemos ruta y parámetros de la URL
        const hash = location.hash.slice(2);
        const [ruta, queryString] = hash.split("?");
        const params = new URLSearchParams(queryString || "");
        const origen = params.get("origen");

        // Eliminamos el header anterior y cargamos el nuevo
        document.querySelector("header")?.remove();
        const pagina = ruta === "itinerarios" ? "itinerarios" : "index";
        document.body.insertAdjacentHTML("afterbegin", Header.render(pagina));

        // Actualizamos el estilo del menú
        actualizarEstiloMenu(ruta === "itinerarios" ? "itinerarios" : "inicio");

        // Mostramos la vista correspondiente
        if (ruta === "itinerarios" && origen) {
            await Controller.mostrarItinerarios(origen);
        } else {
            await Controller.mostrarInicio();
        }

        // Activamos la opción correspondiente en el menú
        Controller.actualizarMenuActivo();
    }
}