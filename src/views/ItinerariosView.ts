import { Itinerario } from "../models/Itinerario.js";

export class ItinerariosView {

  // Mertodo render que recibe el arrai itinerarios como param.
  static render(lista: Itinerario[]): void {

    // Selección del elemento contenedor en el doom.
    const conItinerarios = document.getElementById("itinerarios");

    // Si existe el contenedor pinta el listado de itinerarios
    if (conItinerarios) {
      conItinerarios.innerHTML = "";
      conItinerarios.innerHTML += lista
        .map(i => `<p>${i.nombre + " / " +i.precios[0]} </p>`)
        .join("");
    }
  }
}