import { Controller } from "../controllers/ItinerarioController";
import { Header } from "../components/Header";

function actualizarEstiloMenu(vista: "inicio" | "itinerarios"): void {
  const menuWrapper = document.getElementById("menu-wrapper");
  if (!menuWrapper) return;

  menuWrapper.className = vista === "itinerarios" ? "menu-origen" : "menu-inicio";
}

export class Router {
    
    // Método que se ejecuta la primera vez que carga la aplicación
    static init(): void {
        // Redirige al hash por defecto si no hay ninguno
        if (!location.hash) {
            location.hash = "#/inicio";
        }

        // Escucha cambios en la ruta
        window.addEventListener("hashchange", () => {
            this.ruta().catch(console.error);
        });

        // Ejecuta la primera carga manualmente
        this.ruta().catch(console.error);
    }

    // Metodo que se ejecuta cada vez que cambia la ruta
    static async ruta(): Promise<void> {
        console.log("HASH:", location.hash);

        // Extrae ruta y parámetros
        const hash = location.hash.slice(2); // Quita "#/"
        const [ruta, queryString] = hash.split("?");
        const params = new URLSearchParams(queryString || "");
        const origen = params.get("origen");

        // Limpia header anterior
        document.querySelector("header")?.remove();

        // Inserta el header correspondiente
        const pagina = ruta === "itinerarios" ? "itinerarios" : "index";
        document.body.insertAdjacentHTML("afterbegin", Header.render(pagina));

        // Llama a la funcion para cambiar la clase del menú según la vista
        actualizarEstiloMenu(ruta === "itinerarios" ? "itinerarios" : "inicio");

        // Muestra la vista correspondiente
        if (ruta === "itinerarios" && origen) {
            await Controller.mostrarItinerarios(origen);
        } else {
            await Controller.mostrarInicio();
        }

        // Marca la opción activa del menú
        Controller.actualizarMenuActivo();
    }
}
