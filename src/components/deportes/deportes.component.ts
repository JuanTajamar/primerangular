import { Component } from "@angular/core";

@Component({
    selector: "app-deportes",
    templateUrl: "./deportes.component.html",
    standalone: false,
    styleUrls: ["./deportes.component.css"]
})

export class DeportesComponent {
    public sports: Array<string>
    public numeros: Array<number>
    constructor(){
        this.sports = ["Canicas", "Curling", "Dardos", "Petanca"]
        this.numeros = [6,5,2,7,4,3,10,9]
    }
}