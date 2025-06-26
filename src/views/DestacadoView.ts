import * as c from "../config/config";

export class DestacadoView {
    static render(
        destacado: string,
        modo: "video" | "imagen" | "html",
        altura: string
    ): void {
        const container = document.getElementById("destacado");
        if (!container) return;

        let contenidoHTML = "";

        switch (modo) {
            case "video":
                contenidoHTML = `
          <video autoplay muted loop class="video-fondo">
            <source src="${destacado}" type="video/mp4" />
          </video>
        `;
                break;
            case "imagen":
                contenidoHTML = `<img src="${destacado}" alt="Banner destacado" />`;
                break;
            case "html":
                contenidoHTML = destacado;
                break;
        }

        container.innerHTML = `
      <div class="destacado ${modo}" style="height: ${altura};">
        ${contenidoHTML}
      </div>
    `;
    }
}
