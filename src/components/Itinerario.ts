import { Itinerario as ItinerarioModel } from "../models/Itinerario";

export class Itinerario {
  static async render(it: ItinerarioModel, iata: string): Promise<string> {
    const response = await fetch("/templates/itinerario.html");
    let html = await response.text();

    // Reemplaza los marcadores con los datos reales
    html = html
      .replace("{{id}}", `${iata}-${it.codigo}`)
      .replace("{{nombre}}", it.nombre)
      .replace("{{foto}}", it.imagen)
      .replace("{{precio1}}", it.precios[0].toString())
      //.replace("{{fechas}}", it.fechas.join(", "))
    console.log("[render html]", html);
    return html;
  }
}