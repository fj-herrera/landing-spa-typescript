import { Origen } from "../models/Origen";

// Clase de presentacion del menu
export class MenuView {
    // Método estático que recibe los origenes y la propiedad modo para diferenciar
    // entre inicio e itinerarios, por defecto inicio
    static render(
        origenes: Origen[],
        modo: "inicio" | "origen" = "inicio"
    ): void {
       console.log("Modo:", JSON.stringify(modo), "¿Es 'inicio'?", modo === "inicio");
        // Contenedor donde se va a cargar el menú
        const contMenu = document.getElementById("menu");
        // Si no existe <ul> sale del método
        if (!contMenu) return;

        // Constante con las clases para alternar en el menú segun inicio o itinerarios
        const clase = modo === "inicio" ? "btn btn-inicio" : "btn btn-origen";
        const claseEstilo = modo === "inicio" ? "btn-danger" : "btn-outline-custom btn-sm";

        // Sobre el array de origenes se hace un map para iterar cada origen
        contMenu.innerHTML = origenes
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
    }
}
