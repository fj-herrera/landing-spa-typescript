import { Itinerario } from "./Itinerario";

export class Origen {
    id: string; // alias
    constructor(
        public origen: string,
        public codigo: string,
        public iata: string,
        public vLegal: string,
        public itinerarios: Itinerario[] = [],
        public activo: boolean = true
    ) {
        this.id = codigo; // alias para poder usar `.id`
    }

    getItinerariosActivos(): Itinerario[] {
        return this.itinerarios.filter((i) => i.activo);
    }

    get tieneItinerariosActivos(): boolean {
        return this.getItinerariosActivos().length > 0;
    }
}
