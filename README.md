# Express TypeScript Template

An Express 5 and Zod API starter written in TypeScript with native ES modules, with no database. It follows the WBS Node.js TypeScript template: in development Node runs the `.ts` files directly, and for production TypeScript compiles the project to JavaScript in `dist/`.

The code is organised by feature. Each feature folder holds its routes, controller and schemas. Code that several features use lives in shared folders. The starter comes with one shared folder, `src/middleware/`, and no features yet.

## Quick start

You need the latest LTS of Node.js.

```bash
git clone https://github.com/WebDev-WBSCodingSchool/express-ts-template.git your-project-name
cd your-project-name
rm -rf .git
git init
npm install
npm run dev
```

The API listens on `http://localhost:3000`. `GET /` returns `404` with `{"message":"Not Found"}`, which shows that the server and the shared middleware run.

## Environment variables

The env files are optional. Each script loads its file when it exists and prints a short notice when it doesn't:

| Script        | File                     |
| ------------- | ------------------------ |
| `npm run dev` | `.env.development.local` |
| `npm start`   | `.env.production.local`  |

`PORT` defaults to `3000`. Add your own variables, such as API keys, to these files. `.gitignore` excludes every `.env` file, so they stay out of Git. When you deploy, the host can set the variables instead of a file.

## Project structure

```bash
.
├── package.json              # Scripts, dependencies and import aliases
├── tsconfig.json             # TypeScript configuration
└── src
    ├── app.ts                # Application entry point, mounts the routers
    └── middleware            # Shared middleware (#middleware)
        ├── errorHandler.ts
        ├── index.ts
        ├── notFoundHandler.ts
        └── validateBody.ts
```

### Add a feature

Create a folder for the feature, for example `src/users/`, with:

- `users.routes.ts`: the router, for example `export const userRoutes = Router();`
- `users.controller.ts`: the request handlers
- `users.schemas.ts`: the Zod schemas for request bodies

Imports inside and between features are relative and keep the `.ts` extension, for example `import { CreateUser } from './users.schemas.ts';`. Mount the router in `src/app.ts`, before the not-found handler:

```ts
import { userRoutes } from './users/users.routes.ts';

app.use('/users', userRoutes);
```

### Add a shared folder

Code that several features use goes in a shared folder with an alias in the `imports` field of `package.json`. The `development` entry points to the TypeScript source that `npm run dev` runs, and `default` to the compiled file in `dist/`:

```json
"imports": {
  "#middleware": {
    "development": "./src/middleware/index.ts",
    "default": "./dist/middleware/index.js"
  }
}
```

Import it by its alias anywhere in the project:

```ts
import { errorHandler, notFoundHandler, validateBody } from '#middleware';
```

## Scripts

| Command         | Description                                                                         |
| --------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`   | Run `src/app.ts` with Node, restart on save, read `.env.development.local` if found |
| `npm run build` | Compile `src/` to JavaScript in `dist/`                                             |
| `npm start`     | Build first, then run `dist/app.js`, read `.env.production.local` if found          |

## MongoDB version

The `mongodb` branch is the same starter with a MongoDB connection through Mongoose (`#db`) and a sample blog-posts feature:

```bash
git clone -b mongodb https://github.com/WebDev-WBSCodingSchool/express-ts-template.git your-project-name
```
