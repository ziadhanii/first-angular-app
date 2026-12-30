# FirstAngularApp

**Live demo:** https://ziadhanii.github.io/first-angular-app/

A task management web application built with Angular 19, allowing users to select profiles and manage their tasks.

## Technologies Used

- **Angular 19** (`@angular/core`, `@angular/forms`, `@angular/router`)
- **TypeScript** (~5.7)
- **RxJS** (~7.8)
- **Angular CLI** (19.1.6)
- **Jasmine & Karma** for unit testing

## Project Structure

- `src/app/header/` — Application header component
- `src/app/user/` — User selection components
- `src/app/tasks/` — Task list and task management components
- `src/app/shared/` — Shared UI components
- `src/app/dummy-users.ts` — Sample user data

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
