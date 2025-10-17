import { Component } from '@angular/core';
import { Presentacion } from './presentacion/presentacion';

@Component({
  selector: 'app-app',
  imports: [Presentacion],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  textoEditado: string = '';

  onInput(event: Event): void {
    const target = event.target as HTMLElement;
    this.textoEditado = target.innerText;
    console.log('Texto editado:', this.textoEditado);
  }
}