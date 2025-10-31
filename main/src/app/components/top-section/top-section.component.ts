import { Component } from '@angular/core';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-top-section',
  imports: [MaterialModule],
  templateUrl: './top-section.component.html',
})
export class AppTopSectionComponent {
  constructor() {}
}
