# ProgrammerToday

> Free Online Technical Tutorials, Concept Guides, and Interview Preparation for Java, Spring Boot, REST Web Services, Docker, Kafka, Angular, React, Hibernate & Data Structures.

This repository hosts the static website for **ProgrammerToday**, built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), and deployed on [GitHub Pages](https://pages.github.com).

---

## 🚀 Features

- **100+ Complete Tutorials**: Migrated from the original WordPress database into clean Markdown.
- **Categorized Learning Tracks**:
  - ☕ **Java Track**: Core Java, OOPs, Collections, Exceptions, JVM Architecture, Java 8 Stream API & Lambdas.
  - 🍃 **Spring & Spring Boot**: Dependency Injection, AOP, Actuator, Microservices, Spring Data JPA, Security.
  - ⚡ **REST Web Services**: HTTP Status Codes, Idempotency, Jersey, Jackson, API Security.
  - 🗄️ **Hibernate & JPA**: Entity Lifecycle, 1st & 2nd Level Cache, Mappings, HQL, Interceptors.
  - 🅰️ **Angular & TypeScript**: Components, Routing, Forms, RxJS Observables & Operators.
  - ⚛️ **React.js**: Virtual DOM, State & Props, Lifecycle, Hooks, React Router.
  - 📨 **Apache Kafka**: Architecture, Java Producer & Consumer, Configuration.
  - 🐳 **Docker**: Architecture, Installation, Commands, Java App Containerization.
  - 📊 **Data Structures**: Stack, Queue, Priority Queue, Bubble Sort, Merge Sort.
  - 🛠️ **Dev Tools**: Git Merge vs Rebase, Maven POM, Gradle.
- **Interactive Features**:
  - 🔍 **Instant Full-Text Search**: Press `⌘K` or `Ctrl+K` to search across all tutorials.
  - 🌙 **Dark & Light Mode**: Seamless theme switching with saved preference.
  - 📋 **One-Click Code Copy**: Clean syntax-highlighted code blocks.
  - 📑 **Dynamic Table of Contents & Breadcrumbs**: Easy chapter navigation.
  - 📱 **Mobile Responsive**: Optimized typography and navigation drawer.

---

## 🛠️ Local Development

### Prerequisites
- Node.js 18+ or 20+
- npm

### Setup
```bash
# Clone the repository
git clone https://github.com/your-username/programmertoday.git
cd programmertoday

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:4321` in your browser.

---

## 📦 Build & Deployment

To build the static site locally:
```bash
npm run build
```
The output static HTML/CSS/JS files will be generated in the `dist/` directory.

### GitHub Pages Setup
1. Push this repository to GitHub.
2. In your GitHub repository, go to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. The `.github/workflows/deploy.yml` workflow will automatically build and deploy the website on every push to `main`.
