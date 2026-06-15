import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class HomePage {

  contador: number = 0;
  valorReset: number = 0;
  permitirNegativos: boolean = false;

  incrementar() {
    this.contador = this.contador + 1;
  }

  decrementar() {
    if (this.permitirNegativos == true) {
      this.contador = this.contador - 1;
    } else {
      if (this.contador > 0) {
        this.contador = this.contador - 1;
      }
    }
  }

  reset() {
    this.contador = this.valorReset;
  }

}
