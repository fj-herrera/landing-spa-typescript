export class Itinerario {
    constructor(
        public codigo: string,
        public nombre: string,
        public activo: boolean,
        public dias: string,
        public categorias: string[],
        public tipoVuelo: string,
        public vuelos: string,
        public imagen: string,
        public ciudades: string[],
        public visitas: string[],
        public visitasOpcionales: string[],
        public comidas: string[],
        public fechas: string[],
        public fechasOf: string[],
        public precios: string[],
        public urlReserva: string[],
        public pdfs: string[],
        public paises: string[],
        public fechasTexto?: string, // ← Añadir esta línea
        
    ) {}
}
