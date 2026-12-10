import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormulariNouElementComponent } from '../../../components/formulari-nou-element/formulari-nou-element.component';
import { AuthService } from '../../../services/auth.service';

@Component({
  imports: [FormulariNouElementComponent, RouterLink],
  selector: 'app-admin-page',
  styleUrl: './admin-page.component.scss',
  templateUrl: './admin-page.component.html',
})
export class AdminPageComponent {
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  /** Després de crear un element, navegació programàtica al catàleg */
  vesAlCataleg(): void {
    this.router.navigate(['/cataleg']);
  }
}