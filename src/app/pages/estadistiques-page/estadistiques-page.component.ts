// estadistiques-page.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { EstadistiquesCatalegComponent } from '../../components/estadistiques-cataleg/estadistiques-cataleg.component';
import { LlibreService } from '../../services/llibre.service';

@Component({
  imports: [EstadistiquesCatalegComponent],
  selector: 'app-estadistiques-page',
  styleUrl: './estadistiques-page.component.scss',
  templateUrl: './estadistiques-page.component.html',
})
export class EstadistiquesPageComponent implements OnInit {
  readonly llibreService = inject(LlibreService);

  ngOnInit(): void {
    if (this.llibreService.estat().estat === 'inicial') {
      this.llibreService.carregarTot();
    }
  }
}