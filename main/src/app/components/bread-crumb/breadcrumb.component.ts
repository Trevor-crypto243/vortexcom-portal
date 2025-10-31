import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {MatCard} from "@angular/material/card";

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule, MatCard],
  templateUrl: './breadcrumb.component.html',
})
export class BreadcrumbComponent {
  @Input() title = ''; // Left title
  @Input() items: { label: string; link?: string }[] = []; // Breadcrumb items
}
