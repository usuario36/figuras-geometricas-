export abstract class FiguraGeometrica {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Al ser un método abstracto, no lleva código aquí[cite: 39]. 
  // Obliga a las clases hijas a definir cómo calcular su propio perímetro[cite: 40].
  abstract calcularPerimetro(): number; 
}

