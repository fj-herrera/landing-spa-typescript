import { Router } from "./Router.js";

export class App {
  static start(): void {
    console.log("App iniciada");
    Router.init();
  }
}
