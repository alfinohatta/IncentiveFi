# IncentiveFi

This is a Next.js application for IncentiveFi, a premier marketplace for DeFi claims.

## Core Features

- **Interactive 3D Characters**: Engaging 3D visuals related to DeFi concepts.
- **Claims Marketplace**: A secondary market for users to trade, liquidate, or claim value from DeFi positions.
- **Fully Responsive Design**: Adapts seamlessly to desktop, tablet, and mobile devices.
- **Comprehensive Content Sections**: Detailed information about IncentiveFi's offerings across multiple sections.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Fonts**: [Geist](https://vercel.com/font)

## Project Structure

The project follows the standard Next.js App Router structure.

- `src/app/`: Contains the core application routes and pages.
  - `layout.tsx`: The root layout for the application.
  - `page.tsx`: The main entry point and home page.
  - `globals.css`: Global styles and Tailwind CSS configuration.
- `src/components/`: Contains all React components.
  - `layout/`: Components related to the overall page structure (Header, Footer).
  - `sections/`: Components for each distinct section of the landing page (Hero, About, etc.).
  - `ui/`: Reusable UI elements from ShadCN.
  - `three-*/`: Individual Three.js scene components.
- `src/hooks/`: Custom React hooks used throughout the application (e.g., `use-three.tsx`).
- `src/lib/`: Utility functions and type definitions.
- `public/`: Static assets like images and fonts.
- `tailwind.config.ts`: Tailwind CSS configuration file.
- `next.config.ts`: Next.js configuration file.

## Getting Started

To get started with local development, follow these steps:

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To run the project locally, execute the following command:

```bash
npm run dev
```

This will start the development server, typically on `http://localhost:9002`. Open this URL in your browser to see the application. The page will auto-update as you make changes to the code.

## Building for Production

To create a production-ready build, run:

```bash
npm run build
```

This command will generate an optimized version of your application in the `.next` directory. You can then start the production server with:

```bash
npm run start
```
