import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { Llibre } from '../../models/llibre/llibre.model';

@Component({
  imports: [],
  selector: 'app-estadistiques-cataleg',
  styleUrl: './estadistiques-cataleg.component.scss',
  templateUrl: './estadistiques-cataleg.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush, // redundant a Angular 22: ja és el valor per defecte
})
export class EstadistiquesCatalegComponent {
  @Input({ required: true }) elements: Llibre[] = [];

  get perCategoria(): { categoria: string; total: number }[] {
    const recompte = new Map<string, number>();
    for (const element of this.elements) {
      recompte.set(element.categoria, (recompte.get(element.categoria) ?? 0) + 1);
    }
    return [...recompte].map(([categoria, total]) => ({ categoria, total }));
  }
}
