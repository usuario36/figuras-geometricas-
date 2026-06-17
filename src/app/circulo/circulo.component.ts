import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Circulo } from '../models/Circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true, // Componente independiente
  imports: [IonicModule, FormsModule, CommonModule]
})
export class CirculoComponent {
  radioTexto: string = ''; // Recibe el texto del usuario
  resultado: string = '';

  calcular() {
    const radioNum = parseFloat(this.radioTexto);
    const figura = new Circulo(radioNum);
    this.resultado = "El perímetro es " + figura.calcularPerimetro().toFixed(2) + " cm";
  }
}
