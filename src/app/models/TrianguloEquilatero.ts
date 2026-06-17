import { TrianguloEscaleno } from './TrianguloEscaleno';

export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    // Un triángulo equilátero es un caso especial donde A, B y C son iguales
    super(ladoA, ladoA, ladoA); 
    this.nombre = 'Triángulo Equilátero';
  }
}