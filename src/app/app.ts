import { Component, OnInit, ChangeDetectorRef, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  estaLogueado: boolean = false;
  sidebarActiva: string = 'crear-ticket';
  usuario: string = '';
  mostrarInfoCuenta: boolean = false;
  userData: any = null;

  constructor(private cdr: ChangeDetectorRef, private router: Router) {}

  get esLanding(): boolean {
    return this.router.url === '/';
  }

  get inicialUsuario(): string {
    return this.usuario ? this.usuario.charAt(0).toUpperCase() : '?';
  }

  ngOnInit(): void {
    this.verificarSesion();
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.verificarSesion());
  }

  private verificarSesion(): void {
    this.estaLogueado = sessionStorage.getItem('logueado') === 'true';
    if (this.estaLogueado) {
      this.usuario = sessionStorage.getItem('usuario') || '';
      const raw = sessionStorage.getItem('userData');
      this.userData = raw ? JSON.parse(raw) : null;
    }
    this.cdr.detectChanges();
  }

  cerrarSesion(): void {
    this.estaLogueado = false;
    this.sidebarActiva = 'crear-ticket';
    this.mostrarInfoCuenta = false;
    sessionStorage.removeItem('logueado');
    sessionStorage.removeItem('usuario');
    sessionStorage.removeItem('userData');
    this.router.navigate(['/login']);
    this.cdr.detectChanges();
  }

  scrollA(id: string): void {
    if (!this.esLanding) {
      this.router.navigate(['/']);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  irALogin(): void {
    this.router.navigate(['/login']);
  }

  irARegistro(): void {
    this.router.navigate(['/registro']);
  }

  seleccionarOpcion(opcion: string): void {
    this.sidebarActiva = opcion;
  }

  toggleInfoCuenta(event: Event): void {
    event.stopPropagation();
    this.mostrarInfoCuenta = !this.mostrarInfoCuenta;
  }

  cerrarInfoCuenta(): void {
    this.mostrarInfoCuenta = false;
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.cerrarInfoCuenta();
  }
}
