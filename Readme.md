## Development

### Run Locally

```bash
ng serve
```

Visit [http://localhost:4200](http://localhost:4200) in your browser to view the app.

### Build for Production

```bash
ng build --prod
```

## Scripts

* `ng serve` – Run the app locally
* `ng build` – Build production-ready code
* `ng test` – Run unit tests
* `ng lint` – Run linter
* `ng e2e` – Run end-to-end tests

## Dependencies

Key dependencies include:

* `@angular/core@20.x`
* `@angular/common@20.x`
* `angular-tabler-icons@3.26.0` (peer dependency: Angular 17–19; use `--legacy-peer-deps` with Angular 20)

Additional Angular modules and libraries are included as required by the project.

## Project Structure

```
VortexCom/
├── src/
│   ├── app/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── services/       # Angular services
│   │   ├── models/         # TypeScript interfaces/models
│   │   └── app.module.ts   # Main application module
│   └── assets/             # Images, icons, styles
├── angular.json            # Angular CLI configuration
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

## Contributing

1. Fork the repository
2. Create a new feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m "Add feature"`
4. Push your branch: `git push origin feature-name`
5. Open a Pull Request

## License

This project is licensed under the MIT License.
