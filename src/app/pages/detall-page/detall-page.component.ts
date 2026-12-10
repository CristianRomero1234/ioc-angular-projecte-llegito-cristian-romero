import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { Llibre } from '../../models/llibre/llibre.model';
import { LlibreService } from '../../services/llibre.service';

type Pestanya = 'descripcio' | 'estoc';

interface EstatDetall {
  carregant: boolean;
  element?: Llibre;
  error?: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-detall-page',
  styleUrl: './detall-page.component.scss',
  templateUrl: './detall-page.component.html',
})
export class DetallPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly llibreService = inject(LlibreService);

  /** Pestanya activa, llegida de ?tab= (per defecte, descripció) */
  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(map((params): Pestanya => (params.get('tab') === 'estoc' ? 'estoc' : 'descripcio'))),
    { initialValue: 'descripcio' as Pestanya }
  );

  /** Llibre carregat a partir de :id; cada canvi de paràmetre torna a consultar l'API */
  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) => this.llibreService.obtenirPerId(id).pipe(
        map((element): EstatDetall => ({ carregant: false, element })),
        catchError(() => of<EstatDetall>({ carregant: false, error: 'No s\'ha trobat cap llibre amb aquest identificador.' })),
        startWith<EstatDetall>({ carregant: true })
      ))
    ),
    { initialValue: { carregant: true } as EstatDetall }
  );

  /** Navegació programàtica: canvia la pestanya sense perdre l'id */
  canviaPestanya(tab: Pestanya): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  tornaAlCataleg(): void {
    this.router.navigate(['/cataleg']);
  }
}