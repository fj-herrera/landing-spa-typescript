import { Origen } from "../models/Origen";

// Clase de presentacion del menu
export class MenuView {
    // Método estático que recibe los origenes y la propiedad modo para diferenciar
    // entre inicio e itinerarios, por defecto inicio
    static render(
        origenes: Origen[],
        modo: "inicio" | "origen" = "inicio"
    ): void {
        // Contenedor donde se va a cargar el menú
        const ul = document.getElementById("menu");
        // Si no existe <ul> sale del método
        if (!ul) return;

        // Constante con las 2 clases para alternar en el menú segun icicio o itinerarios
        const clase = modo === "inicio" ? "menu-inicio" : "menu-origen";

        // Sobre el array de origenes se hace un map para iterar cada origen
        ul.innerHTML = origenes
            .map(
                (o) =>
                    `<li class="${clase}"><a href="#/itinerarios?origen=${o.codigo}">${o.origen}</a></li>`
            )
            .join("");
    }
}
