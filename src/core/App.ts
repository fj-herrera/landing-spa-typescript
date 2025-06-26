import { Router } from "./Router";

// Clase que representa el arranque de la app
export class App {
    // metodo estático para iniciar la app
    static start(): void {
        console.log("App iniciada");
        Router.init();
    }
}
