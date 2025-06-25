import { ORIGENES_VALIDOS, RUTA_DATOS, EXTENSION_ARCHIVO } from "../config/config";
import { Origen } from "../models/Origen";

// Clase para armar el meú a partir del json origenes
export class OrigenService {

  // Metódo estático que carga los origenes y devuelve una promesa de arrays de origenes
  static async cargarTodos(): Promise<Origen[]> {
    
    // Inicializacion de un array vacio
    const origenes: Origen[] = [];

    // Bucle para recorrer los orígenes validos
    for (const codigo of ORIGENES_VALIDOS) {
      try {
        
        // Fetch para abrir el json de cada origen con sus atributos extra 
        // que están fuera de itinerarios
        const res = await fetch(`${RUTA_DATOS}${codigo}${EXTENSION_ARCHIVO}`);
        const json = await res.json();
        
        // Instanciacion del origen
        const origen = new Origen(
          json.origen,
          json.codigo,
          json.iata,
          json.vLegal,
          json.itinerarios,
          json.activo
        );

        // Validación antes de añadir el origen a origenes
        if (origen.activo && origen.itinerarios?.some(i => i.activo)) {
          origenes.push(origen);
        }
      // Excepcion que salta si no se encuantra algun origen  
      } catch (e) {
        console.warn(`No se pudo cargar el origen ${codigo}`);
      }
    }

    // Devuelve el array con los origenes ya validados
    return origenes;
  }
}