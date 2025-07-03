import { RUTA_DATOS,EXTENSION_ARCHIVO} from "../config/config";
import { Origen } from "../models/Origen";

// Clase para armar el menú a partir del json de orígenes
export class OrigenService {
  // Variable estática para guardar los orígenes ya cargados
  private static _cache: Origen[] | null = null;

  // Método estático que carga los orígenes y devuelve una promesa de arrays de orígenes
  static async cargarTodos(): Promise<Origen[]> {
    // Si ya están en caché, los devolvemos directamente
    if (this._cache) return this._cache;

    const origenes: Origen[] = [];

    try {
      // 1. Cargamos la lista base de orígenes desde un JSON común
      // Este archivo contendrá solo los datos generales de cada origen
      const resLista = await fetch(`${RUTA_DATOS}origenes${EXTENSION_ARCHIVO}`);
      const lista = await resLista.json(); // Ejemplo: [{codigo: "madrid", activo: true}, ...]

      // 2. Recorremos cada uno de los orígenes listados
      // Saltamos orígenes marcados como inactivos
      for (const info of lista) {
        if (!info.activo) continue;

        try {
          // 3. Cargamos el JSON completo del origen (con itinerarios y demás)
          console.trace("FETCH origenes.json");
          const res = await fetch(`${RUTA_DATOS}${info.codigo}${EXTENSION_ARCHIVO}`);
          const json = await res.json();

          // 4. Instanciamos el objeto Origen con todos sus datos
          const origen = new Origen(
            info.origen,     
            info.codigo,
            info.iata,       
            info.vLegal,
            json.itinerarios,
            info.activo
         );

          // 5. Validamos que tenga al menos un itinerario activo
          if (origen.itinerarios?.some(i => i.activo)) {
            origenes.push(origen);
          }

        } catch (e) {
          // Si no se puede cargar el JSON de un origen, lo saltamos
          console.warn(`No se pudo cargar el archivo JSON de ${info.codigo}`);
        }
      }

    } catch (e) {
      // Si falla la carga de la lista base de orígenes
      console.error("No se pudo cargar la lista de orígenes.");
    }

    // Guardamos en caché y devolvemos los orígenes válidos
    this._cache = origenes;
    return origenes;
  }
}