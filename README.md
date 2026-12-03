# Express TypeScript Template

An Express 5, Mongoose and Zod API written in TypeScript with native ES modules. It follows the WBS Node.js TypeScript template: in development Node runs the `.ts` files directly, and for production TypeScript compiles the project to JavaScript in `dist/`.

The code is organised by feature. Each feature folder holds its routes, controller, model and schemas. Code that several features use lives in shared folders.

## Quick start

You need the latest LTS of Node.js and a MongoDB connection string (a local MongoDB or MongoDB Atlas). This is the `mongodb` branch of the template; `main` is the same starter without MongoDB.

```bash
git clone -b mongodb https://github.com/WebDev-WBSCodingSchool/express-ts-template.git your-project-name
cd your-project-name
rm -rf .git
git init
npm install
```

Create `.env.development.local` in the project root:

```bash
MONGO_URI=mongodb://localhost:27017/express-ts-template
```

Start the development server:

```bash
npm run dev
```

The API listens on `http://localhost:3000`. `GET /posts` returns `[]` on an empty database.

## Project structure

```bash
.
├── package.json                      # Scripts, dependencies and import aliases
├── tsconfig.json                     # TypeScript configuration
└── src
    ├── app.ts                        # Application entry point, mounts the routers
    ├── blog-posts                    # Feature: blog posts
    │   ├── blog-posts.controller.ts  # Request handlers
    │   ├── blog-posts.model.ts       # Mongoose model (BlogPost)
    │   ├── blog-posts.routes.ts      # Router for /posts
    │   └── blog-posts.schemas.ts     # Zod schemas
    ├── db
    │   └── index.ts                  # MongoDB connection (shared, #db)
    └── middleware                    # Shared middleware (#middleware)
        ├── errorHandler.ts
        ├── index.ts
        ├── notFoundHandler.ts
        └── validateBody.ts
```

Imports inside and between features are relative and keep the `.ts` extension, for example `import { BlogPost } from './blog-posts.model.ts';`. Shared folders are reached through the aliases in the `imports` field of `package.json`:

```ts
import '#db';
import { errorHandler, notFoundHandler } from '#middleware';
```

To add a feature, create a folder such as `src/users/` with `users.routes.ts`, `users.controller.ts`, `users.model.ts` and `users.schemas.ts`, then mount its router in `src/app.ts`.

## Endpoints

| Method | Path         | Description                         |
| ------ | ------------ | ----------------------------------- |
| GET    | `/posts`     | List all posts, newest first        |
| POST   | `/posts`     | Create a post (`title`, `content`)  |
| GET    | `/posts/:id` | Get one post                        |
| PUT    | `/posts/:id` | Replace a post (`title`, `content`) |
| DELETE | `/posts/:id` | Delete a post                       |

An invalid body returns `400` with the validation messages. An id that does not exist, or an unknown path, returns `404`.

## Scripts

| Command         | Description                                                                |
| --------------- | -------------------------------------------------------------------------- |
| `npm run dev`   | Run `src/app.ts` with Node, restart on save, read `.env.development.local` |
| `npm run build` | Compile `src/` to JavaScript in `dist/`                                    |
| `npm start`     | Build first, then run `dist/app.js` with `.env.production.local`           |

For `npm start`, create `.env.production.local` with the same variables as the development file.
