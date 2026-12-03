# Finanzas Web

A React frontend for the [Finanzas API](https://github.com/<your-username>/finanzas-api), a personal expense tracker.

It is a work in progress, and this README grows with the project.

## Overview

Finanzas Web is the user interface of a full stack expense tracker (MERN). It talks to the Finanzas API over HTTP and lets a person:

- See their expenses in a list.
- Add new expenses with a form.
- Delete expenses they no longer need.

The project is also part of my learning path into professional full stack development, so it is built in small, reviewable steps.

## Status

| Feature | State |
| --- | --- |
| List expenses | Working |
| Create an expense (form) | In progress |
| Delete an expense | In progress |
| Edit an expense | Planned |
| Categories, filters and pagination | Planned |
| Dashboard with monthly summary | Planned |
| Deployment | Planned |

## Tech stack

- [React](https://react.dev/) (function components and hooks)
- [Vite](https://vitejs.dev/) as the dev server and bundler
- JavaScript, using the browser `fetch` API to call the backend

Coming next: React Router, TypeScript.

## Getting started

### Prerequisites

- Node.js 20 or newer
- The [Finanzas API](https://github.com/<your-username>/finanzas-api) running locally (default: `http://localhost:3000`)

### Installation

```bash
git clone https://github.com/<your-username>/finanzas-web.git
cd finanzas-web
npm install
```

### Configuration

The frontend reads the API address from an environment variable. Create a `.env` file in the project root:

```
VITE_API_URL=http://localhost:3000
```

When the variable is not set, it falls back to `http://localhost:3000`. See `.env.example` for the expected format.

Vite only exposes variables that start with `VITE_`, and everything exposed ends up in the browser bundle, so never put secrets in this file.

### Running the app

```bash
npm run dev
```

Then open `http://localhost:5173`.

Start the API first. The API only accepts requests from `http://localhost:5173` (CORS), so the frontend must run on that port.

### Available scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## How it works

- `src/main.jsx` mounts the `App` component into the `#root` element of `index.html`.
- `App` keeps the list of expenses in state (`useState`).
- A `useEffect` runs once when the component appears, calls `GET /expenses` and stores the response in state.
- If the request fails, the user sees an error message instead of a blank screen.

## Project structure

```
finanzas-web/
├── index.html          # The single HTML page, with the #root element
├── src/
│   ├── main.jsx        # Entry point, renders <App />
│   └── App.jsx         # Main component
├── vite.config.js
├── package.json
└── README.md
```

Components will be split into their own files as the interface grows.

## Roadmap

- [x] Project setup with Vite and React
- [x] List expenses from the API
- [ ] Form to create expenses
- [ ] Button to delete expenses
- [ ] Loading and error states
- [ ] Edit an expense
- [ ] Categories and filters
- [ ] Pagination
- [ ] Dashboard with spending per category
- [ ] Routing between pages
- [ ] Deploy the frontend
- [ ] Login and authentication
- [ ] TypeScript migration

## Related

- Backend: [finanzas-api](https://github.com/<your-username>/finanzas-api)

## Author

Eduardo, Systems Engineering graduate, learning full stack development and looking for a first remote role.

- LinkedIn: https://www.linkedin.com/in/eduardo-daniel-urbina-martinez-702499405/