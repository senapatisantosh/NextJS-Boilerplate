# 🌍 NextJS Boilerplate

<!-- Badges Section -->
<p align="center">
  <!-- Replace with your actual badge links -->
  <a href="https://github.com/your-username/nextjs-boilerplate/actions">
    <img src="https://img.shields.io/github/actions/workflow/status/your-username/nextjs-boilerplate/ci.yml?branch=main" alt="Build Status" />
  </a>
  <a href="https://sonarcloud.io/project/overview?id=your-username_nextjs-boilerplate">
    <img src="https://sonarcloud.io/api/project_badges/measure?project=your-username_nextjs-boilerplate&metric=alert_status" alt="SonarCloud Quality Gate" />
  </a>
</p>

---

A **Next.js 15** boilerplate project with a modern frontend stack, including **TypeScript, Tailwind CSS, ESLint, Prettier, Jest, Storybook, and Cypress-ready setup**.  
This project provides a scalable foundation for building high-performance web applications with best practices baked in.

---

## 🚀 Tech Stack

- **[Next.js 15](https://nextjs.org/)** – React framework with App Router & SSR support
- **React 19** – Latest React features
- **Tailwind CSS v4** – Utility-first CSS styling
- **Storybook 9** – UI component development and documentation
- **Jest + React Testing Library** – Unit testing setup with coverage
- **ESLint + Prettier** – Code linting & formatting (with Tailwind plugin)
- **TypeScript 5** – Static typing
- **Husky** – Pre-commit hooks (linting & formatting)
- **Cypress (planned)** – E2E testing

---

## 📦 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/nextjs-boilerplate.git
cd nextjs-boilerplate
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Now open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠 Available Scripts

| Command                   | Description                                                     |
| ------------------------- | --------------------------------------------------------------- |
| `npm run dev`             | Start the Next.js development server                            |
| `npm run build`           | Build the Next.js application                                   |
| `npm run start`           | Start the production server                                     |
| `npm run lint`            | Run ESLint to check for issues                                  |
| `npm run format`          | Format code with Prettier                                       |
| `npm run format:check`    | Check formatting without writing changes                        |
| `npm run test`            | Run Jest tests with coverage                                    |
| `npm run test:ci`         | Run Jest tests with Cobertura & lcov reporters                  |
| `npm run storybook`       | Run Storybook on [http://localhost:6006](http://localhost:6006) |
| `npm run build:storybook` | Build static Storybook bundle                                   |
| `npm run clean`           | Remove build/test/storybook artifacts                           |

---

## 🎨 Styling with Tailwind CSS

Tailwind CSS is configured with **PostCSS** and a dedicated plugin for **Prettier**.  
Use utility classes in your components and enjoy automatic class sorting when formatting.

Example:

```tsx
export default function Button() {
    return <button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Click Me</button>;
}
```

---

## 📚 Storybook

Storybook is set up to build and document UI components in isolation.  
Run it with:

```bash
npm run storybook
```

Build a static version:

```bash
npm run build:storybook
```

---

## ✅ Testing

This project uses **Jest** and **React Testing Library** for unit tests.

Run tests:

```bash
npm run test
```

With coverage:

```bash
npm run test -- --coverage
```

---

## 🔧 Linting & Formatting

- ESLint is pre-configured with **Next.js + Prettier rules**
- Prettier ensures consistent formatting with **Tailwind plugin**

Check lint:

```bash
npm run lint
```

Format all files:

```bash
npm run format
```

---

## 🧹 Cleaning Up

Remove build, test, and Storybook artifacts:

```bash
npm run clean
```

---

## 📂 Project Structure

```
nextjs-boilerplate/
├── app/                # Next.js App Router pages & layouts
├── components/         # Reusable UI components
├── styles/             # Global styles (Tailwind entry)
├── .eslintrc*          # ESLint configuration
├── jest.config.*       # Jest configuration
├── tailwind.config.js  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project scripts & dependencies
```

---

## 🚦 Roadmap

- [x] Next.js 15 + Tailwind + TypeScript
- [x] ESLint + Prettier + Tailwind Prettier Plugin
- [x] Jest + React Testing Library setup
- [x] Storybook integration
- [x] Husky pre-commit hooks
- [ ] Cypress E2E testing

---

## 📜 License

This project is licensed under the **MIT License**.
