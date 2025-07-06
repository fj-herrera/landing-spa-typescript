export class Acordeon {
  private container: HTMLElement;
  private toggleBtn: HTMLButtonElement;
  private contentBox: HTMLElement;
  private listElement: HTMLUListElement;

  constructor(container: HTMLElement) {
    const toggle = container.querySelector<HTMLButtonElement>(".accordion-toggle");
    const content = container.querySelector<HTMLElement>(".accordion-content");
    const ul = container.querySelector<HTMLUListElement>("ul");

    if (!toggle || !content || !ul) {
      throw new Error(`Estructura incompleta en un acordeón.`);
    }

    this.container = container;
    this.toggleBtn = toggle;
    this.contentBox = content;
    this.listElement = ul;

    this.toggleBtn.addEventListener("click", () => this.toggle());
  }

  private toggle(): void {
    this.container.classList.toggle("open"); // ✅ esta es la línea clave
  }

  // Método estático para inicializar todos los acordeones
  static iniciarTodos(selector: string = ".accordion-item") {
    const acordeones = document.querySelectorAll<HTMLElement>(selector);
    acordeones.forEach(container => new Acordeon(container));
  }
}