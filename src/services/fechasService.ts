import { filtrarFechasPasadas, cadenciaFechas } from "../config/config";

export function filtrarFechasFuturas(fechas: string[]): string[] {
  if (!filtrarFechasPasadas) return fechas;

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const añoActual = hoy.getFullYear();
  const mesActual = hoy.getMonth();

  const meses = [
    "ENE", "FEB", "MAR", "ABR", "MAY", "JUN",
    "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"
  ];

  return fechas
    .map(f => {
        const partes = f.trim().split(" ");
        const mesStr = partes[partes.length - 1].toUpperCase();
        const mes = meses.indexOf(mesStr);
        if (mes === -1) return null;

        const diasParte = f.replace(mesStr, "").replace("y", ",");
        const diasOriginales = diasParte
            .split(",")
            .map(d => parseInt(d.trim()))
            .filter(d => !isNaN(d));

        const diasValidos = diasOriginales.filter(dia => {
            let añoFecha = añoActual;

            if (mes < mesActual && mesActual >= 9) {
            añoFecha += 1;
            }

            const fecha = new Date(añoFecha, mes, dia);
            fecha.setHours(0, 0, 0, 0);

            const fechaLimite = new Date(fecha);
            fechaLimite.setDate(fechaLimite.getDate() - cadenciaFechas);
            fechaLimite.setHours(0, 0, 0, 0);

            return hoy < fechaLimite;
        });

        if (diasValidos.length === 0) return null;

        let textoDias = "";
        if (diasValidos.length === 1) {
            textoDias = diasValidos[0].toString();
        } else if (diasValidos.length === 2) {
            textoDias = `${diasValidos[0]} y ${diasValidos[1]}`;
        } else {
            textoDias = diasValidos.slice(0, -1).join(", ") + " y " + diasValidos.slice(-1);
        }

        return `${textoDias} ${mesStr}`;
        })
        .filter((f): f is string => f !== null); // <- esto elimina los nulls y ajusta el tipo
    
}