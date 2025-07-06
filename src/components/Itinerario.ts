import { Itinerario as ItinerarioModel } from "../models/Itinerario";
import { IMG, PDF } from "../config/config";

export class Itinerario {


    // Metodo para mostrar u ocultar botones de Flyers y Precios
    private static logicaBotones(it: ItinerarioModel) {
        let claseBtn1 = "boton-pdf", claseBtn2 = "boton-pdf",
            claseBtn3 = "boton-pdf hidden",claseReserva1 = "contenedor-precio",
            claseReserva2 = "contenedor-precio",claseReserva3 = "contenedor-precio";
        
        if (it.precios.length === 1) {
            claseBtn3 += " hidden";
            claseReserva2 += " hidden";claseReserva3 += " hidden";
        } else if (it.precios.length === 2) {
            claseReserva3 += " hidden";   
        } else if (it.precios.length === 3) {  
            if (it.precios[0] === "" || it.precios[1] === "") {
            // Si solo tiene el 3er precio      
            claseBtn2 += " hidden"; claseBtn3 = "boton-pdf";
            claseReserva1 += " hidden"; claseReserva2 += " hidden";
            } else {
            // Si tiene los 3 precios  
            claseBtn2 = "boton-pdf mitad"; claseBtn3 = "boton-pdf mitad";
            }
        }

        return {
        claseBtn1,claseBtn2,claseBtn3,claseReserva1,claseReserva2,claseReserva3};
    }
    

    static async render(it: ItinerarioModel, iata: string): Promise<string> {
        const response = await fetch("/templates/itinerario.html");
        let html = await response.text();

        // URLs base
        const iataMin = iata.toLowerCase();
        // Construccion Url pdfs
        const url1 = `${PDF}itinerarios/${iataMin}/${it.pdfs[0]}`;
        const url2 = it.pdfs[1]
            ? `${PDF}flyer/${iataMin}/${it.pdfs[1]}`
            : "";
        const url3 = it.pdfs[2]
            ? `${PDF}flyer/${iataMin}/${it.pdfs[2]}`
            : "";
        // Llamada al metodo para mostrar y ocultar botones    
        const {claseBtn1,claseBtn2,claseBtn3,claseReserva1,claseReserva2,claseReserva3} 
            = this.logicaBotones(it);

        const noches = (Number(it.dias) - 1).toString();
        const lasCiudades = it.ciudades.join(" > ");
        const lasCategorias = it.categorias.join(" y ");

        // Ya no hace falta volver a calcular nada de fechas aquí:
        const fechasTexto = it.fechasTexto ?? ""; // Ya viene precalculado
        
        // Función que resalta en negrita las 3 letras del mes (al final del bloque)
        function resaltarMes(bloque: string): string {
        return bloque.replace(/([A-Z]{3})(?=\s*$)/, "<strong>$1</strong>");}
        // Aplica la función a cada bloque del array
        const bloquesConNegrita = (it.fechasTexto ?? "").split("|").map(b => resaltarMes(b.trim()));

        // Une los bloques transformados
        const fechasHTML = bloquesConNegrita.join(" ");
        const visitasIncluidas = it.visitas.map(v => `<li>${v}</li>`).join("");    
        
        const vuelos = it.vuelos?.replace(/Esp/g, iata) ?? "";




        const comidasTexto = it.comidas && Number(it.comidas) > 0
        ? `${it.comidas}`
        : "";

        const extrasOpcionales = (it.visitasOpcionales ?? [])
        .map(v => `<li>${v}</li>`).join("");

        const mostrarExtras = (it.visitasOpcionales?.length ?? 0) > 0 || Number(it.comidas) > 0;
        const claseExtras = mostrarExtras ? "" : "hidden";
        const claseIntro1 = (it.visitasOpcionales?.length ?? 0) > 0 ? "intro-excursiones" : "intro-excuriones hidden";
        const claseIntro2 = Number(it.comidas) > 0 ? "intro-comidas" : "intro-comidas hidden";

        // Reemplaza los marcadores con los datos reales
        html = html
            // Bloque izq.
            .replace("{{id}}", `${iataMin}_${it.codigo}`)
            .replace("{{nombre}}", it.nombre)
            .replace("{{foto}}", `${IMG}${it.imagen}`)
            .replace("{{tipo_vuelo}}", `${it.tipoVuelo}`)
            .replace("{{url_itiCompleto}}", url1)
            .replace("{{url_flyer}}", url2)
            .replace("{{btn-pdf}}", claseBtn2)
            .replace("{{url_flyer-alt}}", url3)
            .replace("{{btn-pdf-alt}}", claseBtn3)
            .replace("{{precio1}}", (it.precios[0] ?? "").toString())
            .replace("{{reserva1}}", it.urlReserva[0].toString())
            .replace("{{claseReserva1}}", claseReserva1)
            .replace("{{precio2}}", (it.precios[1] ?? "").toString())
            .replace("{{reserva2}}", (it.urlReserva[2] ?? "").toString())
            .replace("{{claseReserva2}}", claseReserva2)
            .replace("{{precio3}}", (it.precios[2] ?? "").toString())
            .replace("{{reserva3}}", (it.urlReserva[2] ?? "").toString())
            .replace("{{claseReserva3}}", claseReserva3)

            // Bloque dcho.
            .replace("{{dias}}", it.dias)
            .replace("{{noches}}", noches)
            .replace("{{ciudades}}", lasCiudades)
            .replace("{{categorias}}", lasCategorias)
            .replace("{{fechas}}", fechasHTML)
            .replace("{{vuelos}}", vuelos)
            .replace("{{visitasIncluidas}}", visitasIncluidas)
            .replace("{{comidas}}", comidasTexto)
            .replace("{{visitasOpcionales}}", extrasOpcionales)
            .replace("{{claseExtras}}", claseExtras)
            .replace("{{claseIntro1}}", claseIntro1)
            .replace("{{claseIntro2}}", claseIntro2);
        return html;
    }
}
