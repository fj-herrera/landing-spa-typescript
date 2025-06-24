import { ORIGENES_VALIDOS, RUTA_DATOS, EXTENSION_ARCHIVO } from "../config/config";
import { Origen } from "../models/Origen";

export class OrigenService {
  static async cargarTodos(): Promise<Origen[]> {
    const origenes: Origen[] = [];

    for (const codigo of ORIGENES_VALIDOS) {
      try {
        const res = await fetch(`${RUTA_DATOS}${codigo}${EXTENSION_ARCHIVO}`);
        const json = await res.json();
        const origen = new Origen(
          json.origen,
          json.codigo,
          json.iata,
          json.vLegal,
          json.itinerarios,
          json.activo
        );

        
        if (origen.activo && origen.itinerarios?.some(i => i.activo)) {
          origenes.push(origen);
        }
      } catch (e) {
        console.warn(`No se pudo cargar el origen ${codigo}`);
      }
    }

    return origenes;
  }
}