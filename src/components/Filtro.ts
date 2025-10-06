export class Filtro {
    
    static render(paises: string[], paisSeleccionado: string = ""): string {
        const textoBoton = paisSeleccionado || "Todos los países";
        
        const opcionesPaises = paises.map(pais => 
            `<li><a href="#" class="filtro-opcion" data-pais="${pais}">${pais}</a></li>`
        ).join("");

        return `
            <div class="filtro-paises">
                <button class="filtro-btn" id="filtro-paises-btn">
                    <span class="filtro-texto">${textoBoton}</span>
                    <span class="filtro-icono">▼</span>
                </button>
                <ul class="filtro-dropdown hidden" id="filtro-paises-lista">
                    <li><a href="#" class="filtro-opcion ${!paisSeleccionado ? 'activo' : ''}" data-pais="">Todos los países</a></li>
                    ${opcionesPaises}
                </ul>
            </div>
        `;
    }

    static inicializarEventos(): void {
        const boton = document.getElementById('filtro-paises-btn');
        const dropdown = document.getElementById('filtro-paises-lista');
        
        if (!boton || !dropdown) return;

        // Toggle dropdown al hacer clic en el botón
        boton.addEventListener('click', (e) => {
            e.preventDefault();
            dropdown.classList.toggle('hidden');
            boton.classList.toggle('activo');
        });

        // Cerrar dropdown al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!boton.contains(e.target as Node) && !dropdown.contains(e.target as Node)) {
                dropdown.classList.add('hidden');
                boton.classList.remove('activo');
            }
        });

        // Manejar selección de país
        dropdown.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target as HTMLElement;
            
            if (target.classList.contains('filtro-opcion')) {
                const paisSeleccionado = target.getAttribute('data-pais') || '';
                const textoBoton = paisSeleccionado || "Todos los países";
                
                // Actualizar texto del botón
                const textoSpan = boton.querySelector('.filtro-texto');
                if (textoSpan) {
                    textoSpan.textContent = textoBoton;
                }

                // Actualizar clases activas
                dropdown.querySelectorAll('.filtro-opcion').forEach(opcion => {
                    opcion.classList.remove('activo');
                });
                target.classList.add('activo');

                // Cerrar dropdown
                dropdown.classList.add('hidden');
                boton.classList.remove('activo');

                // Disparar evento personalizado para el filtrado
                const eventoFiltro = new CustomEvent('paisSeleccionado', {
                    detail: { pais: paisSeleccionado }
                });
                document.dispatchEvent(eventoFiltro);
            }
        });
    }

    static obtenerPaisesUnicos(itinerarios: any[]): string[] {
        const paisesSet = new Set<string>();
        
        itinerarios.forEach(itinerario => {
            if (itinerario.paises && Array.isArray(itinerario.paises)) {
                itinerario.paises.forEach((pais: string) => paisesSet.add(pais));
            }
        });

        return Array.from(paisesSet).sort();
    }
}