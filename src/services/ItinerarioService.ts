import { Itinerario } from "../models/Itinerario";
import { filtrarFechasFuturas } from "../services/fechasService";

// Clase / Servicio para cargar los itinerarios
export class ItinerarioService {
    // Metodo estático y asíncronio que recibe un origen
    // y devuelve una lista de Itinerarios
    static async cargarItinerarios(origen: string): Promise<Itinerario[]> {
        // 1 Se cargan los JSON de forma paralela
        const [resBase, resRegional] = await Promise.all([
            fetch("data/itinerarios.json"),
            fetch(`data/${origen.toLowerCase()}.json`),
        ]);

        // 2 Constantes para almacenar el resultado de ambos Json
        const itinerarioJson = await resBase.json();
        const regionalJson = await resRegional.json();
        const regionalItinerarios = regionalJson.itinerarios;

        // 3 Se compone el itinerario con ambos contenidos y se devuelve una lista
        // de estos
        return itinerarioJson
            .map((base: any) => {
                // comprueba que el circuito tiene contenido regional, si no pasa a null
                const extra = regionalItinerarios.find(
                    (r: any) => r.codigo === base.codigo
                );
                if (!extra) return null;

                // Sustitución de Esp por el IATA del origen.
                const vuelosFinal = base.vuelos.replaceAll(
                    "ESP",
                    origen.toUpperCase()
                );


                // Filtra las fechas válidas desde extra.fechas
                const fechasValidas = filtrarFechasFuturas(extra.fechas);

                
                // Genera el texto formateado para mostrar (opcional)
                const fechasTexto = fechasValidas.join(" | ");
                // Establece si está activo
                const activo = fechasValidas.length > 0;

                // Instamciación del objeto itinerario
                return new Itinerario(
                    base.codigo,
                    base.nombre,
                    activo, // sobrescribe el valor anterior
                    base.dias,
                    base.categorias,
                    base.tipoVuelo,
                    vuelosFinal,
                    base.imagen,
                    base.ciudades,
                    base.visitas,
                    base.visitasOpcionales,
                    base.comidas,
                    fechasValidas,
                    extra.fechasOf,
                    extra.precios,
                    extra.urlReserva,
                    extra.pdfs,
                    base.paises,
                    fechasTexto
                );
                // Elimina los Nulls devueltos cuando no encuentra coincidencia
            })
            
            .filter(Boolean);
    }
}
