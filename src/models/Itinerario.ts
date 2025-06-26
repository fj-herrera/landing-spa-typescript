export class Itinerario {
    constructor(
        public codigo: string,
        public nombre: string,
        public activo: boolean,
        public categorias: string[],
        public tipoVuelo: string,
        public vuelos: string,
        public imagen: string,
        public ciudades: string,
        public visitas: string[],
        public visitasOpcionales: string[],
        public comidas: string[],
        public fechas: string[],
        public precios: string[],
        public urlReserva: string[],
        public pdfs: string[]
    ) {}

    // render(): string {
    //   const pdfLinks = this.pdfs?.map(pdf =>
    //     `<a href="${pdf}" target="_blank">📄 Ver PDF</a>`
    //   ).join("<br>") || "";

    //   return `
    //     <div class="itinerario">
    //       <h2>${this.nombre}</h2>
    //       <img src="${this.imagen}" alt="${this.nombre}" />
    //       <p>${this.descripcion}</p>
    //       <p><strong>Precio:</strong> ${this.precio ?? "Consultar"}</p>
    //       <div>${pdfLinks}</div>
    //       <a href="${this.urlReserva}" target="_blank">Reservar</a>
    //     </div>
    //   `;
    // }
}
