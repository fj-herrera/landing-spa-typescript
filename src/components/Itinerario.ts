import { Itinerario as ItinerarioModel } from "../models/Itinerario";
import { IMG, PDF } from "../config/config";

export class Itinerario {
  static async render(it: ItinerarioModel, iata: string): Promise<string> {
    const response = await fetch("/templates/itinerario.html");
    let html = await response.text();
    console.log(IMG + it.imagen)

    // URLs base
    const url1 = `${PDF}itinerarios/${iata.toLowerCase()}/${it.pdfs[0]}`;
    const url2 = it.pdfs[1] ? `${PDF}flyer/${iata.toLowerCase()}/${it.pdfs[1]}` : "";
    const url3 = it.pdfs[2] ? `${PDF}flyer/${iata.toLowerCase()}/${it.pdfs[2]}` : "";

    // Clases condicionales
    let claseBtn1 = "boton-pdf";
    let claseBtn2 = "boton-pdf";
    let claseBtn3 = "boton-pdf hidden";

    if (it.pdfs.length === 2) {
    claseBtn3 = "boton-pdf hidden";
    } else if (it.pdfs.length === 3) {
    claseBtn2 += " mitad";
    claseBtn3 = "boton-pdf mitad";
    }

    // Reemplaza los marcadores con los datos reales
    html = html
      .replace("{{id}}", `${iata}-${it.codigo}`)
      .replace("{{nombre}}", it.nombre)
      .replace("{{foto}}", `${IMG}${it.imagen}`)
      .replace("{{tipo_vuelo}}", `${it.tipoVuelo}`)
      .replace("{{url_itiCompleto}}", url1)
      .replace("{{url_flyer}}", url2)
      .replace("{{btn-pdf}}",claseBtn2)
      .replace("{{url_flyer-alt}}", url3)
      .replace("{{btn-pdf-alt}}",claseBtn3)
      .replace("{{precio1}}", it.precios[0].toString())
      //.replace("{{fechas}}", it.fechas.join(", "))
    return html;
  }
}