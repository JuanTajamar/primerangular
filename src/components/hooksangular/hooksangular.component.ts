import { Component, OnInit,DoCheck } from "@angular/core";

@Component({
    selector: "hooks-angular",
    templateUrl: './hooksangular.component.html',
    standalone: false
})

export class HooksAngular implements OnInit, DoCheck{
    constructor() {
        console.log("Constructor: Primer método de inicio de Component")

    }

    ngOnInit(): void {
        console.log("Soy On Init, después de constructor!!!!")
    }

    ngDoCheck(): void {
        console.log("NgCheck cambiando algo en Render!!!")
    }
}