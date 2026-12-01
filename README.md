# VMixWebControllerBE

Backend service built for controlling **vMix** broadcast overlays during **Mobile Legends: Bang Bang (MLBB)** esports tournaments. Created while working as an Esports Tournament Organizer & Broadcast Graphic Artist to bridge the web operator panel (`VMixWebControllerFE`) and the vMix production host over Socket.IO and vMix TCP/XML, with Prisma/MySQL persistence for tournament teams and rosters.

## Features

- vMix TCP/XML integration (`src/vMixServer.ts`, `src/utils/XMLParser.ts`) for live input state, tally/acts tracking, draft countdown sync, and `SetText` / `SetImage` overlay commands
- Socket.IO server (`src/socketIoServer.ts`) relaying match overlay commands and syncing team/player rosters
- Prisma ORM schema and migrations (`prisma/schema.prisma`) for `Team` and `Player` records
- Local-only demo seeder (`prisma/seed-demo.cjs`) and `/health` check endpoint (`src/index.ts`)

## Tech Stack

- TypeScript + Node.js
- Express + Socket.IO
- Prisma + MySQL / MariaDB
- `node-vmix` + `vmix-js-utils` + `fast-xml-parser`

## Installation

```bash
pnpm install
cp .env.example .env
```

Update `DATABASE_URL`, `VMIX_HOST`, and `LOCAL_PORT` in `.env`, then apply schema and start:

```bash
npx prisma db push
npx ts-node src/index.ts
```

For an isolated local demo database ending in `_demo`, you can populate sample teams with:

```bash
VMIX_DEMO=1 node prisma/seed-demo.cjs
```

## Project Structure

```text
├── prisma/
│   ├── schema.prisma       # Team & Player models
│   ├── migrations/         # Prisma SQL migrations
│   └── seed-demo.cjs       # Guarded local demo seeder
├── src/
│   ├── index.ts            # Express + HTTP + Socket.IO entrypoint
│   ├── socketIoServer.ts   # Socket.IO handlers for teams & vMix commands
│   ├── vMixServer.ts       # vMix TCP/XML bridge
│   └── utils/              # Logger and XML parser
├── .env.example
└── package.json
```

## License

No license declared.
