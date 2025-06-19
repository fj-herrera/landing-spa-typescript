import { Itinerario } from "../models/Itinerario";

export class ItinerarioService {
  static async cargarDesdeOrigen(origen: string): Promise<Itinerario[]> {
    const [resBase, resRegional] = await Promise.all([
      fetch("data/itinerarios.json"),
      fetch(`data/${origen.toLowerCase()}.json`)
    ]);

    const baseData = await resBase.json();       // todos los itinerarios base
    const regionalJson = await resRegional.json(); // origen + itinerarios[]
    const regionalItinerarios = regionalJson.itinerarios;

    return baseData.map((base: any) => {
      const extra = regionalItinerarios.find((r: any) => r.codigo === base.codigo);
      if (!extra) return null;

      const vuelosFinal = base.vuelos.replaceAll("ESP", origen.toUpperCase());

      return new Itinerario(
        base.codigo,
        base.nombre,
        extra.activo,
        base.categorias,
        base.tipoVuelo,
        vuelosFinal,
        base.imagen,
        base.ciudades,
        base.visitas,
        base.visitasOpcionales,
        base.comidas,
        extra.fechas,
        extra.precios,
        extra.urlReserva,
        extra.pdfs
      );
    }).filter(Boolean);
  }
}