import { Service, computed, signal } from '@angular/core';

export interface Usuari {
  nom: string;
  rol: 'admin';
}

const CLAU_STORAGE = 'cataleg-usuari';
const NOM_SIMULAT = 'aquellQueLlegeix';
const CONTRASENYA_SIMULADA = 'ioc2026';

@Service()
export class AuthService {
  private readonly usuariSignal = signal<Usuari | null>(this.llegirSessio());

  readonly usuari = this.usuariSignal.asReadonly();
 
  readonly autenticat = computed(() => this.usuariSignal() !== null);

  /** Autenticació simulada: qualsevol nom de 3+ caràcters amb la contrasenya fixa */
  inicia(nom: string, contrasenya: string): boolean {
    const nomNet = nom.trim();
    if (nomNet.length < 3 || nomNet !== NOM_SIMULAT || contrasenya !== CONTRASENYA_SIMULADA) {
      return false;
    }
    const usuari: Usuari = { nom: nomNet, rol: 'admin' };
    this.usuariSignal.set(usuari);
    this.desarSessio(usuari);
    return true;
  }

  tanca(): void {
    this.usuariSignal.set(null);
    this.desarSessio(null);
  }

  private llegirSessio(): Usuari | null {
    try {
      const desat = localStorage.getItem(CLAU_STORAGE);
      return desat ? (JSON.parse(desat) as Usuari) : null;
    } catch {
      return null;
    }
  }

  private desarSessio(usuari: Usuari | null): void {
    try {
      if (usuari) {
        localStorage.setItem(CLAU_STORAGE, JSON.stringify(usuari));
      } else {
        localStorage.removeItem(CLAU_STORAGE);
      }
    } catch {
      // Sense persistència, la sessió dura fins que es tanca la pestanya
    }
  }
}