export class FooterView {
    static mostrar(version: string): void {
        const footer = document.getElementById("footer");
        if (!footer) return;

        // Mostrar el footer
        footer.classList.remove("hidden");

        // Ocultar todos los bloques legales
        const bloques = footer.querySelectorAll(".legal");
        bloques.forEach((b) => b.classList.add("hidden"));

        // Mostrar el bloque correspondiente
        const legal = document.getElementById(`legal-${version}`);
        if (legal) legal.classList.remove("hidden");
        else console.warn(`Versión legal "${version}" no encontrada.`);
    }

    static ocultar(): void {
        const footer = document.getElementById("footer");
        if (footer) footer.classList.add("hidden");
    }
}
