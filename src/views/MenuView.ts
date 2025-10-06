import { Origen } from "../models/Origen";
import { Filtro } from "../components/Filtro";
import { mostrarFiltroPaises } from "../config/config";

// Clase de presentacion del menu
export class MenuView {
    // Método estático que recibe los origenes y la propiedad modo para diferenciar
    // entre inicio e itinerarios, por defecto inicio
    static render(
        origenes: Origen[],
        modo: "inicio" | "origen" = "inicio",
        paises: string[] = [],
        paisSeleccionado: string = ""
    ): void {
       console.log("Modo:", JSON.stringify(modo), "¿Es 'inicio'?", modo === "inicio");
        // Contenedor donde se va a cargar el menú
        const contMenu = document.getElementById("menu");
        // Si no existe <ul> sale del método
        if (!contMenu) return;

        // Constante con las clases para alternar en el menú segun inicio o itinerarios
        const clase = modo === "inicio" ? "btn btn-inicio" : "btn btn-origen";
        const claseEstilo = modo === "inicio" ? "btn-danger" : "btn-outline-custom btn-sm";

        // HTML del filtro de países (solo en modo origen y si está habilitado)
        const filtroHTML = modo === "origen" && paises.length > 0 && mostrarFiltroPaises
            ? `<div class="filtro-container">${Filtro.render(paises, paisSeleccionado)}</div>` 
            : "";

        // Sobre el array de origenes se hace un map para iterar cada origen
        const menuHTML = origenes
            .map(o => {
                const claseFinal = `${o.iata.toLowerCase()} ${clase}`;
                if (modo === "inicio") { 
                    return `<a class="${claseFinal} ${claseEstilo}" href="#/itinerarios?origen=${o.codigo}">
                        ${o.origen}</a>`;
                } else {   
                    return `<a class="${claseFinal} ${claseEstilo}" href="#/itinerarios?origen=${o.codigo}">
                        ${o.origen}</a>`;
                }
            })
            .join("");

        // Combinar el menú con el filtro
        contMenu.innerHTML = menuHTML + filtroHTML;

        // Inicializar eventos del filtro si se está mostrando y está habilitado
        if (modo === "origen" && paises.length > 0 && mostrarFiltroPaises) {
            // Usar setTimeout para asegurar que el DOM esté listo
            setTimeout(() => {
                Filtro.inicializarEventos();
            }, 0);
        }
    }
}
