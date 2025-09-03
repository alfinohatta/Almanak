# Almanak 3D - AI-Driven Financial Strategies

Almanak is a Web3 platform for building, optimizing, and deploying financial strategies with AI-driven Financial Agents. This project is a Next.js application, showcasing a modern and vibrant user interface.

## Project Structure

The project is organized as follows:

```
/
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router pages and layouts
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # React components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   ├── sections/       # Page sections (Hero, About, etc.)
│   │   ├── ui/             # ShadCN UI components
│   │   └── logo.tsx        # Logo component
│   └── lib/                # Utility functions
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Frameworks and Tools

This project is built with the following technologies:

- **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with [ShadCN UI](https://ui.shadcn.com/) for components
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Development

To run the project locally, follow these steps:

1.  **Install Dependencies**:
    Open a terminal and run the following command to install the necessary packages:
    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    Once the dependencies are installed, start the Next.js development server:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    The application will be available at [http://localhost:9002](http://localhost:9002).

## Scripts

- `npm run dev`: Starts the development server with Turbopack.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Lints the codebase for errors.
- `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
