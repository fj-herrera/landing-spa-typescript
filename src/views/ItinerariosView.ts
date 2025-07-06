import { Itinerario } from "../components/Itinerario";
import { Itinerario as ItinerarioModel } from "../models/Itinerario";
import { Acordeon } from "../components/Acordeon";

export class ItinerariosView {
    // Metodo que aññade un listener del scroll y cambia la clase a nav
    static activarScrollMenu(): void {
        window.addEventListener("scroll", () => {
            const nav = document.querySelector("nav");
            const destacado = document.getElementById("destacado");

            if (!nav || !destacado) return;

            const umbral =  destacado.offsetHeight; 

            if (window.scrollY > umbral) {
                nav.classList.add("scroll-activo");
            } else {
                nav.classList.remove("scroll-activo");
            }
        });
    }

    static async render(lista: ItinerarioModel[], iata: string): Promise<void> {
        const contenedor = document.getElementById("itinerarios");
        if (!contenedor) return;

        const htmls = await Promise.all(
            lista
            .filter(it => it.activo) // ⬅️ aquí está el cambio
            .map(it => Itinerario.render(it, iata))
        );

        contenedor.innerHTML = htmls.join("");
         // Instanciar acordeones desde la clase Acordeon
        Acordeon.iniciarTodos();
    }

}