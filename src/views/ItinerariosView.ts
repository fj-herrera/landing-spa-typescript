import { Itinerario } from "../components/Itinerario";
import { Itinerario as ItinerarioModel } from "../models/Itinerario";

export class ItinerariosView {
    static async render(lista: ItinerarioModel[], iata: string): Promise<void> {
        const contenedor = document.getElementById("itinerarios");
        if (!contenedor) return;

        const htmls = await Promise.all(lista.map(it => Itinerario.render(it, iata)));
        contenedor.innerHTML = htmls.join("");
    }

}