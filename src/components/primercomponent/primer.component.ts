import { Component } from "@angular/core";

// Un component debe tener siempre la declaración de su contenido
@Component ({
    // Debemos declarar el nombre del component mediante su selector en "html"
    // En angular, los selectores llevan guión
    selector: "primer-component",
    standalone: false,
    templateUrl: './primer.component.html',
    styleUrls: ['./primer.component.css']
})

// Cada component siempre debe teber una clase asociada en su ts
// Dicho nombre de clase si lleca mayusculas y se declara dentro de "app.module.ts"
export class PrimerComponent {
    // Aquí es donde se declaran las variables
    // Dichas variables deben tener un tipado siempre (TypeScript)
    public titulo: string;
    public descripcion: string;
    public year: number;

    // En angular, al igual que en react, tenemos un constructor.
    // En dicho constructor, será donde iniciaremos/instanciaremos los elementos de mi clase
    constructor() {
        // Para acceder a los objetos de la clase, utilizaremos la palabra "this"
        this.titulo = "Hoy es martes";
        this.descripcion = "Hoy gana el Madrid!!!!";
        this.year = 2025;
    }
}