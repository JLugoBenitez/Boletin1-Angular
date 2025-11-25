import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CommonModule} from '@angular/common';
import {max} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('boletin1');
  // Realiza un array llamado playas donde almacenes las cinco playas favoritas que
  // tengas. Recorra ahora dicho array mostrando las playas que ocupan posición par.

  public playas: string[] = [
    "Chipiona",
    "Matalascañas",
    "La Caleta",
    "Mazagón",
    "Bolonia"
  ];

  public notas: number[] = [2,3,6,7,3,9,1];

  public edades: number[] = [18 ,19 ,11 ,10 ,35 ,29 ,49 ,50 ,67 ,87];

  public recorrer_playas() : string[]{
    return this.playas.filter((data,idx) => idx%2 == 0);
}
  public pintar_nota_max() : number{
    return this.notas.reduce((max, actual) => actual > max ? actual : max )
  }
  public pintar_nota_min() : number{
    return this.notas.reduce((min, actual) => actual < min ? actual : min)
  }

  public obten_media():number{
    let edades_filter = this.edades.filter(edad => edad > 18 && edad <= 50);
    let result: number=edades_filter.reduce((acum,edad) => acum + edad)/ edades_filter.length;
    return Number (result.toFixed(2));
  }
}

