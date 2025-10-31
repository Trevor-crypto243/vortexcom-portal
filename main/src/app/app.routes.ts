import { Routes } from '@angular/router';
import { BlankComponent } from './layouts/blank/blank.component';
import { FullComponent } from './layouts/full/full.component';
import { LandingLayout } from './layouts/landing/landing.layout';
// import { AuthGuard } from './core/guards/auth.guard';
// import { LoginGuard } from './core/guards/login.guard';

export const routes: Routes = [

  // ============================================================
  // 2️⃣ Main App Layout (Authenticated area)
  // ============================================================
  {
    path: '',
    component: FullComponent,
    // pathMatch: 'full', // prevents route collisions

    // canActivate: [AuthGuard],
    children: [
      {
        path: 'home-page',
        loadChildren: () =>
          import('./pages/home/home.routes').then((m) => m.HomeRoutes),
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./pages/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'ui-components',
        loadChildren: () =>
          import('./pages/ui-components/ui-components.routes').then(
            (m) => m.UiComponentsRoutes
          ),
      },
      {
        path: 'extra',
        loadChildren: () =>
          import('./pages/extra/extra.routes').then((m) => m.ExtraRoutes),
      },
    ],
  },

  // ============================================================
  // 1️⃣ Public Landing Page
  // ============================================================
  {
    path: '',
    component: LandingLayout, // Shown when user visits '/'
    pathMatch: 'full', // prevents route collisions
    children: [
      {
        path: 'home-page',
        loadChildren: () =>
          import('./pages/home/home.routes').then((m) => m.HomeRoutes),
      },
    ]
    // canActivate: [LoginGuard], // optional: redirect logged-in users
  },


  // ============================================================
  // 3️⃣ Auth Layout (Login/Register)
  // ============================================================
  {
    path: '',
    component: BlankComponent,
    children: [
      {
        path: 'authentication',
        loadChildren: () =>
          import('./pages/authentication/authentication.routes').then(
            (m) => m.AuthenticationRoutes
          ),
      },
    ],
  },

  // ============================================================
  // 4️⃣ Wildcard Route (404)
  // ============================================================
  {
    path: '**',
    redirectTo: 'authentication/error',
  },
];
