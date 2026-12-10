import { Component, OnInit, inject } from '@angular/core';
import { CriterisCerca, LlibreService } from '../../services/llibre.service';
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';
import { PreferitsPanelComponent } from '../../components/preferits-panel/preferits-panel.component';
import { PreferitsService } from '../../services/preferits.service';
import { Llibre } from '../../models/llibre/llibre.model';
import { FormulariNouElementComponent } from '../../components/formulari-nou-element/formulari-nou-element.component';
import { ActivatedRoute, Router } from '@angular/router';
import { LlistaElementsComponent } from '../../components/llista-elements/llista-elements.component';

@Component({
  imports: [
    FormulariCercaComponent,
    PreferitsPanelComponent,
    LlistaElementsComponent,
    FormulariNouElementComponent,
  ],
  selector: 'app-cataleg-page',
  styleUrl: './cataleg-page.component.scss',
  templateUrl: './cataleg-page.component.html',
})
export class CatalegPageComponent implements OnInit {
  readonly llibreService = inject(LlibreService);
  readonly preferitsService = inject(PreferitsService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly criterisInicials: CriterisCerca = {
    terme: this.route.snapshot.queryParamMap.get('terme') ?? '',
    categoria: this.route.snapshot.queryParamMap.get('categoria') ?? '',
  };

  ngOnInit(): void {
    this.llibreService.cercar(this.criterisInicials);
  }

  onCerca(criteris: CriterisCerca): void {
    this.llibreService.cercar(criteris);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        terme: criteris.terme || null,
        categoria: criteris.categoria || null,
      },
      queryParamsHandling: 'merge',
    });
  }

  reintentar(): void {
    this.llibreService.reintentar();
  }
  togglePreferit(element: Llibre): void {
    if (this.preferitsService.esPreferit(element.id)) {
      this.preferitsService.eliminarPreferit(element.id);
    } else {
      this.preferitsService.afegirPreferit(element.id, element.titol);
    }
  }

  veureDetall(element: Llibre): void {
    this.router.navigate(['/elements', element.id], { queryParams: { tab: 'descripcio' } });
  }
}
