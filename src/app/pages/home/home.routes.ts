import { Routes } from '@angular/router';

import {LandingComponent} from "./landingpage/landing.component";
import {FaqComponent} from "./faq/faq.component";

// Import your components for the landing-related pages
// import { AboutComponent } from './about/about.component';
// import { TermsComponent } from './terms/terms.component';
// import { PrivacyComponent } from './privacy/privacy.component';
// import { ContactComponent } from './contact/contact.component';
// import { FaqComponent } from './faq/faq.component';

export const HomeRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: LandingComponent,
        data: {
          title: 'LandingPage',
          urls: [{ title: 'Home' }],
        },
      },
      {
        path: 'faqs',
        component: FaqComponent,
        data: {
          title: 'Faq',
          urls: [
            { title: 'Faq', url: '/home' },
            { title: 'Faq' },
          ],
        },
      },
      // {
      //   path: 'terms',
      //   component: TermsComponent,
      //   data: {
      //     title: 'Terms & Conditions',
      //     urls: [
      //       { title: 'Home', url: '/home' },
      //       { title: 'Terms & Conditions' },
      //     ],
      //   },
      // },
      // {
      //   path: 'privacy',
      //   component: PrivacyComponent,
      //   data: {
      //     title: 'Privacy Policy',
      //     urls: [
      //       { title: 'Home', url: '/home' },
      //       { title: 'Privacy Policy' },
      //     ],
      //   },
      // },
      // {
      //   path: 'contact',
      //   component: ContactComponent,
      //   data: {
      //     title: 'Contact Us',
      //     urls: [
      //       { title: 'Home', url: '/home' },
      //       { title: 'Contact Us' },
      //     ],
      //   },
      // },
      // {
      //   path: 'faq',
      //   component: FaqComponent,
      //   data: {
      //     title: 'FAQ',
      //     urls: [
      //       { title: 'Home', url: '/home' },
      //       { title: 'FAQ' },
      //     ],
      //   },
      // },
    ],
  },
];
