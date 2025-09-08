import { filtrarFechasPasadas, cadenciaFechas } from "../config/config";



export function filtrarFechasFuturas(fechas: string[]): string[] {
    // Si no se quiere filtrar, devolver tal cual
    if (!filtrarFechasPasadas) return fechas;
   
    // Dia actual sin horas
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    // Obtener año y mes actuales
    const añoActual = hoy.getFullYear();
    const mesActual = hoy.getMonth();
    // Constante de meses
    const meses = [
        "ENE", "FEB", "MAR", "ABR", "MAY", "JUN",
        "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"
    ];

  return fechas
    .map(f => {
        // Divide la cadena 'f' en partes separadas por espacios y obtiene el mes en mayúsculas
        const partes = f.trim().split(" ");
        const mesStr = partes[partes.length - 1].toUpperCase();

        // Busca el índice del mes en el array 'meses'
        const mes = meses.indexOf(mesStr);
        if (mes === -1) return null;

        // Elimina el nombre del mes y reemplaza "y" por "," para separar los días
        const diasParte = f.replace(mesStr, "").replace("y", ",");

        // Convierte las partes en números (días), filtrando los que no son válidos
        const diasOriginales = diasParte
            .split(",")
            .map(d => parseInt(d.trim()))
            .filter(d => !isNaN(d));

        // Filtra los días que cumplen con la condición de fecha límite
        const diasValidos = diasOriginales.filter(dia => {
            let añoFecha = añoActual;

            // Si el mes ya pasó y estamos en septiembre o después, suma un año
            if (mes < mesActual && mesActual >= 9) {añoFecha += 1;}

            // Crea la fecha con el día y mes correspondiente
            const fecha = new Date(añoFecha, mes, dia);
            fecha.setHours(0, 0, 0, 0);

            // Calcula la fecha límite restando 'cadenciaFechas' días
            const fechaLimite = new Date(fecha);
            fechaLimite.setDate(fechaLimite.getDate() - cadenciaFechas);
            fechaLimite.setHours(0, 0, 0, 0);

            // Solo incluye los días cuya fecha límite es posterior a hoy
            return hoy < fechaLimite;
        });

        // Si no hay días válidos, retorna null
        if (diasValidos.length === 0) return null;

        // Construye el texto con los días válidos en formato legible
        let textoDias = "";
        if (diasValidos.length === 1) {textoDias = diasValidos[0].toString();} 
        else if (diasValidos.length === 2) { textoDias = `${diasValidos[0]} y ${diasValidos[1]}`;} 
        else {textoDias = diasValidos.slice(0, -1).join(", ") + " y " + diasValidos.slice(-1);}

        // Retorna el texto con los días válidos y el mes
        return `${textoDias} ${mesStr}`;
        })

        // Elimina los valores null y ajusta el tipo del array resultante
        .filter((f): f is string => f !== null); // <- esto elimina los nulls y ajusta el tipo
}

export function esFechaOferta(fecha: string, fechasOferta: string[]): boolean {
    // Compara la fecha renderizada con el array de fechas de oferta
    return fechasOferta.includes(fecha.trim());
}