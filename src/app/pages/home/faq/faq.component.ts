import { Component } from '@angular/core';
import {MatCard, MatCardSubtitle, MatCardTitle} from "@angular/material/card";
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from "@angular/material/expansion";
import {BreadcrumbComponent} from "../../../components/bread-crumb/breadcrumb.component";

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardSubtitle,
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    BreadcrumbComponent,
  ]
})
export class FaqComponent {
  faqs = [
    {
      question: 'What is the Bamburi Cement Admin Dashboard?',
      answer:
        'The Bamburi Cement Admin Dashboard is a centralized platform designed to help management and operations teams monitor plant performance, sales analytics, logistics efficiency, and other key metrics in real time.',
    },
    {
      question: 'Who can use the dashboard?',
      answer:
        'The dashboard is accessible to authorized personnel, including plant supervisors, sales managers, finance officers, and senior management. Each role has a personalized view with relevant data and reports.',
    },
    {
      question: 'What kind of information can I view here?',
      answer:
        'Users can view production data, inventory levels, fleet tracking, sales reports, customer orders, energy usage, and financial summaries—all integrated for better decision-making and transparency.',
    },
    {
      question: 'How often is the data updated?',
      answer:
        'The system automatically synchronizes with Bamburi’s ERP and data collection systems at regular intervals, ensuring reports and dashboards always display the most up-to-date information available.',
    },
    {
      question: 'Is my data secure on the dashboard?',
      answer:
        'Yes. All connections and stored data are secured using encryption and role-based access control. Only authorized users can access specific features and data modules.',
    },
    {
      question: 'Can the dashboard be accessed remotely?',
      answer:
        'Yes. The platform is web-based and can be securely accessed from any device through the company’s VPN or authorized login portal.',
    },
    {
      question: 'What should I do if I encounter a system issue?',
      answer:
        'If you face a technical issue, you can report it via the built-in Help section, or contact the IT support team directly through the Support Chat available on the dashboard.',
    },
  ];
}
