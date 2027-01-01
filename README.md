# FirstAngularApp

**Live demo:** https://ziadhanii.github.io/first-angular-app/

A task management web application built with Angular 22, allowing users to select profiles and manage their tasks.

## Technologies Used

- **Angular 22** (`@angular/core`, `@angular/forms`, `@angular/router`)
- **TypeScript** (~6.0)
- **RxJS** (~7.8.0)
- **Angular CLI** (22.3.2)
- **Jasmine & Karma** for unit testing

## Project Structure

- `src/app/header/` — Application header component
- `src/app/user/` — User selection components
- `src/app/tasks/` — Task list and task management components
- `src/app/shared/` — Shared UI components
- `src/app/dummy-users.ts` — Sample user data

## Screenshots

The app, annotated. Images live in `docs/screenshots`.

| | |
|:--:|:--:|
| <img src="docs/screenshots/user-select.png" alt="Pick a user on the left to see their tasks." width="420"> | <img src="docs/screenshots/tasks.png" alt="Each task shows its title, date and description; Add Task adds another and Complete closes one." width="420"> |

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm start
   ```

   Open `http://localhost:4200/` in your browser.

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Run unit tests:**

   ```bash
   npm test
   ```
