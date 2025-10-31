import { Component } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {MatToolbar} from "@angular/material/toolbar"; // Import RouterLink for the [routerLink] directive

@Component({
  selector: 'app-layout-page',
  standalone: true,
  imports: [
    RouterLink,
    RouterOutlet,
    MatToolbar,
    // Add RouterLink to imports for the links
  ],
  // Point to the external HTML and SCSS files
  templateUrl: './landing.layout.html',
  // styleUrls: ['./landing.component.scss']
})
export class LandingLayout {
  // Add a property for the current year to keep the footer dynamic
  currentYear = new Date().getFullYear();
}
