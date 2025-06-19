import { Origen } from "../models/Origen";

export class MenuView {
  static render(origenes: Origen[]): void {
    const ul = document.getElementById("menu");
    if (!ul) return;

    ul.innerHTML = origenes
      .map(o => `<li><a href="itinerarios.html?origen=${o.codigo}">${o.origen}</a></li>`)
      .join("");
  }
}