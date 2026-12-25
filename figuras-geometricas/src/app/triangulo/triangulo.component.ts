import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonImg,
  IonText
} from '@ionic/angular';

import { TrianguloEscaleno } from '../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonImg,
    IonText
  ]
})
export class TrianguloComponent {

  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;

  resultado: number | null = null;
  mostrarError = false;

  calcular(): void {

    this.resultado = null;
    this.mostrarError = false;

    if (
      this.ladoA === null ||
      this.ladoB === null ||
      this.ladoC === null ||
      this.ladoA <= 0 ||
      this.ladoB <= 0 ||
      this.ladoC <= 0
    ) {
      this.mostrarError = true;
      return;
    }

    if (
      this.ladoA + this.ladoB <= this.ladoC ||
      this.ladoA + this.ladoC <= this.ladoB ||
      this.ladoB + this.ladoC <= this.ladoA
    ) {
      this.mostrarError = true;
      return;
    }

    const triangulo = new TrianguloEscaleno(
      this.ladoA,
      this.ladoB,
      this.ladoC
    );

    this.resultado = triangulo.calcularPerimetro();
  }

}