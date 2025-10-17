import { Component } from '@angular/core';

@Component({
  selector: 'app-presentacion',
  imports: [],
  templateUrl: './presentacion.html',
  styleUrl: './presentacion.scss'
})
export class Presentacion {

  textoEditado = "Holi";

  onInput(event: Event){
    console.log("Holi onInput");
  }

}
