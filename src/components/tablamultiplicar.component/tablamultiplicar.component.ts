import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-tablamultiplicar-component',
  standalone: false,
  templateUrl: './tablamultiplicar.component.html',
  styleUrl: './tablamultiplicar.component.css',
})
export class TablamultiplicarComponent {
  @ViewChild("cajanumero") cajanumero!: ElementRef
  public numeros: Array<number>
  public numero: number

  constructor() {
    this.numero = 0;
    this.numeros = new Array<number>()

  }

  mostrarTabla(): void {
    this.numero = parseInt(this.cajanumero.nativeElement.value)
    let aux = new Array<number>();
    for(let i = 1; i <= 10; i++){
      let operacion = this.numero * i
      aux.push(operacion)
    }
    this.numeros = aux
  }
}
