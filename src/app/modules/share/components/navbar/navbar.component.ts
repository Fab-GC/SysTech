import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ShareModule } from '../../share.module';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone: true,
  imports: [ShareModule],
})
export class NavbarComponent {
  public menuOpen = false;
  public visibleSidebar: boolean = false;
  public menuItems: MenuItem[] = [];

  ngOnInit() {
    this.menuItems = [
      {
        label: 'Servicios',
        icon: 'pi pi-fw pi-cog',
        items: [
          {
            label: 'Lista de servicios',
            icon: 'pi pi-fw pi-user',
            routerLink: '/list-services',
          },
          {
            label: 'Agregar servicios',
            icon: 'pi pi-fw pi-lock',
            routerLink: '/register',
          },
          {
            label: 'Agregar clientes',
            icon: 'pi pi-fw pi-lock',
            routerLink: '/client',
          },
        ],
      },
      {
        label: 'Entrega de producto',
        icon: 'pi pi-fw pi-question',
        items: [
          {
            label: 'Lista de entregas',
            icon: 'pi pi-fw pi-user',
            routerLink: '/list-delivery',
          },
          {
            label: 'Nueva entrega',
            icon: 'pi pi-fw pi-lock',
            routerLink: '/register-delivery',
          },
        ],
      },
    ];
  }

  public toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  public showSidebar(): void {
    this.visibleSidebar = true;
  }
}
