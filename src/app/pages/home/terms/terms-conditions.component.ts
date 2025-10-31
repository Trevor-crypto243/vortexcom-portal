import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import {BreadcrumbComponent} from "../../../components/bread-crumb/breadcrumb.component";

interface TermsSection {
  title: string;
  content: string;
}

@Component({
  selector: 'app-terms-conditions',
  standalone: true,
  imports: [CommonModule, MatCardModule, BreadcrumbComponent],
  templateUrl: './terms-conditions.component.html',
})
export class TermsConditionsComponent {
  // Breadcrumb data
  breadcrumbTitle = 'Terms & Conditions';
  breadcrumbItems = [
    { label: 'Dashboard', link: '/dashboard' },
    { label: 'Terms & Conditions' },
  ];

  // Terms sections and text data
  termsSections: TermsSection[] = [
    {
      title: '1. Acceptance of Terms',
      content: `
        By accessing or using the Bamburi Cement Admin Dashboard, you agree to comply
        with these Terms & Conditions. Please read them carefully before using our platform.
      `,
    },
    {
      title: '2. Use of the Dashboard',
      content: `
        The platform is intended for authorized personnel only. Users are responsible
        for maintaining the confidentiality of login credentials and ensuring proper
        use according to their roles.
      `,
    },
    {
      title: '3. Intellectual Property',
      content: `
        All content, designs, software, and materials provided on the dashboard are
        the property of Bamburi Cement PLC and protected by intellectual property laws.
        Unauthorized copying or distribution is prohibited.
      `,
    },
    {
      title: '4. User Responsibilities',
      content: `
        Users must not attempt to access restricted areas, introduce malicious software,
        or interfere with system operations. Any violations may result in suspension or
        legal action.
      `,
    },
    {
      title: '5. Data Accuracy',
      content: `
        Users are responsible for ensuring that all data entered into the dashboard is
        accurate and up-to-date. Bamburi Cement is not liable for decisions based on
        incorrect or incomplete data provided by users.
      `,
    },
    {
      title: '6. Limitation of Liability',
      content: `
        Bamburi Cement PLC is not liable for any indirect, incidental, or consequential
        damages arising from the use of the platform. The dashboard is provided “as-is”
        and without warranties.
      `,
    },
    {
      title: '7. Modifications to Terms',
      content: `
        Bamburi Cement reserves the right to modify these Terms & Conditions at any time.
        Users will be notified of significant changes, and continued use of the platform
        constitutes acceptance of the updated terms.
      `,
    },
    {
      title: '8. Contact Information',
      content: `
        For questions regarding these Terms & Conditions, please contact our support or
        compliance team through
        <a href="https://www.lafarge.co.ke" target="_blank" class="text-primary text-decoration-none">
          Bamburi Cement official website
        </a>.
      `,
    },
  ];
}
