import { ORIGENES_VALIDOS,RUTA_DATOS,EXTENSION_ARCHIVO} from "../config/config";
import { Origen } from "../models/Origen";

// Clase para armar el menú a partir del json de orígenes
export class OrigenService {
    // Variable estática para guardar los orígenes ya cargados
    private static _cache: Origen[] | null = null;

    // Método estático que carga los orígenes y devuelve una promesa de arrays de orígenes
    static async cargarTodos(): Promise<Origen[]> {
        // Si ya están en caché, los devolvemos directamente
        if (this._cache) return this._cache;

        // Inicialización de un array vacío
        const origenes: Origen[] = [];

        // Bucle para recorrer los orígenes válidos
        for (const codigo of ORIGENES_VALIDOS) {
            try {
                // Fetch para abrir el json de cada origen con sus atributos extra
                // que están fuera de itinerarios
                const res = await fetch(
                    `${RUTA_DATOS}${codigo}${EXTENSION_ARCHIVO}`
                );
                const json = await res.json();

                // Instanciación del origen
                const origen = new Origen(
                    json.origen,
                    json.codigo,
                    json.iata,
                    json.vLegal,
                    json.itinerarios,
                    json.activo
                );

                // Validación antes de añadir el origen a origenes
                if (
                    origen.activo &&
                    origen.itinerarios?.some((i) => i.activo)
                ) {
                    origenes.push(origen);
                }

                // Excepción que salta si no se encuentra algún origen
            } catch (e) {
                console.warn(`No se pudo cargar el origen ${codigo}`);
            }
        }

        // Guardamos en caché y devolvemos el array con los orígenes ya validados
        this._cache = origenes;
        return origenes;
    }
}
