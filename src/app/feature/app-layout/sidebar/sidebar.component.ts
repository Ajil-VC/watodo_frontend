import { Component, inject } from '@angular/core';
import { SidebarService } from '../../../services/sidebar.service';
import { CommonModule, NgClass } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [NgClass, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

  s = inject(SidebarService);

  get isCollapsed() {
    return this.s.isCollapsed;
  }

  get isMobileOpen() {
    return this.s.isMobileOpen;
  }

  toggleDesktop() {
    this.s.toggleDesktop();
  }
}
