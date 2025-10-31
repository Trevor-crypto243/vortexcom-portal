import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {MatToolbar} from "@angular/material/toolbar";
import {MatCard, MatCardContent, MatCardTitle} from "@angular/material/card";
import {MatGridList, MatGridTile} from "@angular/material/grid-list";
import {MatDivider} from "@angular/material/divider";
import {MatList, MatListItem} from "@angular/material/list";

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    RouterLink,
    MatToolbar,
    MatCard,
    MatGridTile,
    MatCardTitle,
    MatCardContent,
    MatDivider,
    MatList,
    MatListItem,
    MatGridList,
    // Add RouterLink to imports for the links
  ],
  // Point to the external HTML and SCSS files
  templateUrl: './landing.component.html',
  // styleUrls: ['./landing.component.scss']
})
export class LandingComponent {
  // Add a property for the current year to keep the footer dynamic
  currentYear = new Date().getFullYear();

  openEmail(ke: string) {

  }
}
