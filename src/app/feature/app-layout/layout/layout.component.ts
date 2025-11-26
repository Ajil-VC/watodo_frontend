import { Component, inject } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { SidebarComponent } from "../sidebar/sidebar.component";
import { RouterOutlet } from '@angular/router';
import { SidebarService } from '../../../services/sidebar.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-layout',
  imports: [HeaderComponent, SidebarComponent, RouterOutlet, NgClass],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

  s = inject(SidebarService);

  get isSidebarCollapsed() {
    return this.s.isCollapsed;
  }

}
