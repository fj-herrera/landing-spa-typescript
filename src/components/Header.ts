import { IMG } from "../config/config";

export class Header {
    static render(pagina: "index" | "itinerarios" = "index"): string {
        //console.log("Renderizando header con:", pagina);
        // condicionales ternarios para asignar valores según este en una u otra pag
        const logo =
            pagina === "itinerarios"
                ? IMG + "logo-spt-blanco.png"
                : IMG + "logo-spt.png";

        return `
      <header>
        <div class="container-fluid">
          <div class="logo-container">
              <a href="/">
                  <img class="logo" src="${logo}" alt="Logo">
              </a>    
          </div>
        </div>
      </header>
    `;
    }
}
