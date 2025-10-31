import { Component } from '@angular/core';
import { CoreService } from 'src/app/services/core.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-branding',
  imports: [RouterModule],
  template: `
    <a [routerLink]="['/']" class="b-3">
<!--      <img-->
<!--        src="./assets/images/logos/logo.svg"-->
<!--        class="align-middle m-2"-->
<!--        alt="logo"-->
<!--      />-->
      <!-- logo.component.html -->
      <div class="logo-container">
        <div class="logo-icon">B</div>
        <div class="logo-text">
          <div class="company-name">Bamburi Cement</div>
          <div class="subtitle">admin dashboard</div>
        </div>
      </div>

    </a>
  `,
})
export class BrandingComponent {
  options = this.settings.getOptions();
  constructor(private settings: CoreService) {}
}
