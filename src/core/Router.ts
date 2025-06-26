import { Controller } from "../controllers/ItinerarioController";
import { Header } from "../components/Header";

export class Router {
    static init(): void {
        if (!location.hash) {
            location.hash = "#/inicio";
        }

        window.addEventListener("hashchange", this.ruta);
        // Ejecuta la primera carga manualmente
        this.ruta();
    }

    static async ruta(): Promise<void> {
        const hash = location.hash.slice(2); // Quita el "#/"
        const [ruta, queryString] = hash.split("?");
        const params = new URLSearchParams(queryString || "");
        const origen = params.get("origen");

        // Limpia header anterior
        document.querySelector("header")?.remove();

        // Decide qué header renderizar
        const pagina = ruta === "itinerarios" ? "itinerarios" : "index";
        document.body.insertAdjacentHTML("afterbegin", Header.render(pagina));

        // Cambia la clase del menú según la vista
        const menuWrapper = document.getElementById("menu-wrapper");
        if (menuWrapper) {
            menuWrapper.className =
                ruta === "itinerarios" ? "menu-origen" : "menu-inicio";
        }

        // Muestra la vista según la ruta
        if (ruta === "itinerarios" && origen) {
            await Controller.mostrarDesdeOrigen(origen);
        } else {
            Controller.mostrarInicio();
        }

        Controller.actualizarMenuActivo();
    }
}
