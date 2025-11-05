import { Component } from "@angular/core";

@Component({
    selector: "app-deportesv2",
    templateUrl: "./deportesv2.component.html",
    standalone: false,
    styleUrls: ["./deportesv2.component.css"]
})

export class DeportesV2Component {
    public sports: Array<string>
    public numeros: Array<number>
    constructor(){
        this.sports = ["Canicas", "Curling", "Dardos", "Petanca"]
        this.numeros = [6,5,2,7,4,3,10,9]
    }
}