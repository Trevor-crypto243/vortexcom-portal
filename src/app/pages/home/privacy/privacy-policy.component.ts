import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import {BreadcrumbComponent} from "../../../components/bread-crumb/breadcrumb.component";

interface PolicySection {
  title: string;
  content: string;
}

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule, MatCardModule, BreadcrumbComponent],
  templateUrl: './privacy-policy.component.html',
})
export class PrivacyPolicyComponent {
  // Breadcrumb data
  breadcrumbTitle = 'Privacy Policy';
  breadcrumbItems = [
    { label: 'Dashboard', link: '/dashboard' },
    { label: 'Privacy Policy' },
  ];

  // Policy sections and text data
  policySections: PolicySection[] = [
    {
      title: '1. Introduction',
      content: `
        At <strong>Bamburi Cement PLC</strong>, we value your privacy and are committed
        to protecting your personal data. This Privacy Policy explains how we collect,
        use, and protect your information when you interact with our systems, websites,
        and digital platforms.
      `,
    },
    {
      title: '2. Information We Collect',
      content: `
        We may collect personal information such as your name, email address, contact
        number, company details, and technical data such as IP addresses and browser
        information when you access our services.
      `,
    },
    {
      title: '3. How We Use Your Information',
      content: `
        Your data helps us improve customer experience, manage accounts, communicate
        effectively, enhance platform functionality, and comply with legal obligations.
        We do not sell or rent your data to third parties.
      `,
    },
    {
      title: '4. Data Protection and Security',
      content: `
        Bamburi Cement implements industry-standard technical and organizational
        measures to ensure your personal data remains secure from unauthorized access,
        alteration, or loss.
      `,
    },
    {
      title: '5. Data Sharing',
      content: `
        We may share data with trusted partners and service providers only where
        necessary for business operations or legal compliance — under strict
        confidentiality and data-protection terms.
      `,
    },
    {
      title: '6. Your Rights',
      content: `
        You have the right to access, correct, or delete your data, and to withdraw
        consent where applicable. Requests can be made through our official support
        or compliance channels.
      `,
    },
    {
      title: '7. Contact Us',
      content: `
        If you have questions about this Privacy Policy or our data-handling practices,
        please contact our <strong>Data Protection Officer</strong> through
        <a href="https://www.lafarge.co.ke" target="_blank" class="text-primary text-decoration-none">
          Bamburi Cement’s official website
        </a>.
      `,
    },
  ];
}
