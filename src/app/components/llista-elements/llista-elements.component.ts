import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';

import { Llibre } from '../../models/llibre/llibre.model';

@Component({
  imports: [ScrollingModule],
  selector: 'app-llista-elements',
  styleUrl: './llista-elements.component.scss',
  templateUrl: './llista-elements.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,   // redundant a Angular 22: ja és el valor per defecte
})
export class LlistaElementsComponent {
  @Input({ required: true }) elements: Llibre[] = [];
  @Output() selecciona = new EventEmitter<Llibre>();

  /** Alçada fixa de cada fila, necessària per al scroll virtual */
  readonly alcadaFila = 96;

  trackById(_index: number, element: Llibre): string {
    return element.id;
  }
}