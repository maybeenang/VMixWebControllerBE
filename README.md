# VMixWebControllerBE

Backend for a **vMix web controller**: a TypeScript service that bridges a vMix instance with a web frontend via Socket.IO, with Prisma for persistence.

## Features

- vMix TCP/XML integration (`src/vMixServer.ts`, `src/utils/XMLParser.ts`)
- Socket.IO server for the frontend (`src/socketIoServer.ts`)
- Prisma ORM with migrations (`prisma/schema.prisma`)
- Logging utility (`src/utils/Logger.ts`)

## Tech Stack

- TypeScript + Node.js
- Socket.IO
- Prisma
- nodemon (dev)

## Installation

```bash
pnpm install
```

Configure the environment (`.env copy` is included as a reference; rename to `.env`).

Run migrations:

```bash
npx prisma migrate dev
```

## Running

```bash
npm run dev        # via nodemon
# or
npx ts-node src/index.ts
```

## Project Structure

```
├── prisma/                 # Schema + migrations
├── src/
│   ├── index.ts            # Entry point
│   ├── socketIoServer.ts   # Socket.IO server
│   ├── vMixServer.ts       # vMix TCP connection
│   └── utils/              # Logger, XML parser
└── package.json
```

## License

No license declared.
