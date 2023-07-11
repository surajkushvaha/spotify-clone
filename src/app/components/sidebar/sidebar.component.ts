import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
   public menus = [
    {
      title: 'Dashboard',
      icon: 'fa-house',
      link: '/dashboard'
    },
    {
      title: 'Search',
      icon: 'fa-magnifying-glass',
      link: '/search'
    }
   ]
}
