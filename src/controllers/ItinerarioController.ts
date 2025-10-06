/* Preferencias de config.ts */
import { DESTACADO_PORTADA, MODO_PORTADA,ALTO_PORTADA, } from "../config/config";
import { DESTACADO_ITINERARIO,MODO_ITINERARIO,ALTO_ITINERARIO,} from "../config/config";

/* Resto de servicios y vistas */
import { ItinerarioService } from "../services/ItinerarioService";
import { ItinerariosView } from "../views/ItinerariosView";
import { DestacadoView } from "../views/DestacadoView";
import { FooterView } from "../views/FooterView";
import { OrigenService } from "../services/OrigenService";
import { MenuView } from "../views/MenuView";
import { Filtro } from "../components/Filtro";
import { mostrarFiltroPaises } from "../config/config";

// Define la clase controladora general de la landing
export class Controller {

    // Método para mostrar inicio
    static async mostrarInicio(): Promise<void> {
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
          app.innerHTML = ``;
        }
         const listaOrigenes = await OrigenService.cargarTodos();
        MenuView.render(listaOrigenes, "inicio");
    }

    // Método para mostrar los itinerarios de un origen concreto
    static async mostrarItinerarios(origen: string): Promise<void> {

        // Cambio de la clase en post-header -> itinerarios
        const main = document.getElementById("post-header");
        if (main) {
            main.classList.remove("inicio");
            main.classList.add("itinerarios");
        }

        // Renderiza el destacado
        DestacadoView.render(
            DESTACADO_ITINERARIO,
            MODO_ITINERARIO,
            ALTO_ITINERARIO
        );

        // Selecciona el contenedor y si existe le quita la class hidden
        const app = document.getElementById("itinerarios");
        if (app) {
            app.classList.remove("hidden");
        }

        // Carga la lista de itinerarios desde el servicio, según el origen pasado
        const lista = await ItinerarioService.cargarItinerarios(origen);

        // Obtener países únicos de los itinerarios para el filtro (si está habilitado)
        const paisesUnicos = mostrarFiltroPaises ? Filtro.obtenerPaisesUnicos(lista) : [];

        // Cambia el bloque del legal segun la version
        const origenes = await OrigenService.cargarTodos();
        const origenActual = origenes.find((o) => o.id === origen);
        const versionLegal = origenActual?.vLegal || "1";
        console.log("vlegl : " + versionLegal)
        // Renderiza el footer usando la vista
        FooterView.mostrar(versionLegal);

        // Renderiza los itinerarios usando la vista
        ItinerariosView.render(lista, origenActual!.iata);

        console.log(origen + " | Itinerarios cargados:", lista);
       // Renderiza el menú en modo origen con filtro de países
        MenuView.render(origenes, "origen", paisesUnicos);
        
        // Configurar el listener para el filtro de países (solo si está habilitado)
        if (mostrarFiltroPaises) {
            document.addEventListener('paisSeleccionado', (event: any) => {
                const paisSeleccionado = event.detail.pais;
                console.log('País seleccionado:', paisSeleccionado);
                
                // Filtrar itinerarios por país
                const itinerariosFiltrados = paisSeleccionado 
                    ? lista.filter(itinerario => 
                        itinerario.paises && itinerario.paises.includes(paisSeleccionado))
                    : lista;
                
                // Re-renderizar la vista con los itinerarios filtrados
                ItinerariosView.render(itinerariosFiltrados, origenActual!.iata);
                
                // Re-renderizar el menú manteniendo la selección
                MenuView.render(origenes, "origen", paisesUnicos, paisSeleccionado);
            });
        }
        
        ItinerariosView.activarScrollMenu();
    }

    // Método que marca como activo el enlace del menú que coincide con la ruta y origen actuales
    public static actualizarMenuActivo(): void {
        const hash = location.hash; // Ej: "#/itinerarios?origen=barcelona"
        const [rutaBase, paramStr] = hash.split("?");
        const params = new URLSearchParams(paramStr);
        const origenActual = params.get("origen");

        const links = document.querySelectorAll("nav a");

        links.forEach(link => {
            const hrefAttr = link.getAttribute("href") || "";
            const [hrefBase, hrefParams] = hrefAttr.split("?");
            const hrefOrigen = new URLSearchParams(hrefParams).get("origen");

            // Limpia siempre antes
            link.classList.remove("active");

            // Compara tanto la ruta como el origen
            const coincide =
            hrefBase === rutaBase &&
            (origenActual === hrefOrigen || (origenActual === null && hrefOrigen === null));

            if (coincide) {link.classList.add("active");}
           
        });
    }
    
}
