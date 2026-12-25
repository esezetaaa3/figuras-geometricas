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

import { Circulo } from '../models/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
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
export class CirculoComponent {

  radio: number | null = null;
  resultado: number | null = null;
  mostrarError = false;

  calcular(): void {

    this.resultado = null;
    this.mostrarError = false;

    if (this.radio === null || this.radio <= 0) {
      this.mostrarError = true;
      return;
    }

    const circulo = new Circulo(this.radio);

    this.resultado = circulo.calcularPerimetro();
  }

}