import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TrianguloEscaleno } from '../models/TrianguloEscaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class TrianguloComponent {
  ladoA: string = '';
  ladoB: string = '';
  ladoC: string = '';
  resultado: string = '';

  calcular() {
    const a = parseFloat(this.ladoA);
    const b = parseFloat(this.ladoB);
    const c = parseFloat(this.ladoC);

    const figura = new TrianguloEscaleno(a, b, c);
    this.resultado = "El perímetro es " + figura.calcularPerimetro() + " cm";
  }
}

