import { Itinerario } from "../models/Itinerario.js";

export class ItinerariosView {
  static render(lista: Itinerario[]): void {
    const app = document.getElementById("app")!;
    app.innerHTML = "<h1>Itinerarios</h1>";
    app.innerHTML += lista.map(i => `<p>${i.nombre}</p>`).join("");
    //app.innerHTML += lista.map(i => i.render()).join("");
  }
}
