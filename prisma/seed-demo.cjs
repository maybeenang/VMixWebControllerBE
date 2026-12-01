const { PrismaClient } = require("@prisma/client");

if (
  process.env.VMIX_DEMO !== "1" ||
  process.env.NODE_ENV === "production" ||
  !process.env.DATABASE_URL
) {
  throw new Error(
    "Set VMIX_DEMO=1 and provide a non-production DATABASE_URL ending in _demo."
  );
}

const parsed = new URL(process.env.DATABASE_URL);
const dbName = parsed.pathname.replace(/^\//, "");
if (
  !dbName.endsWith("_demo") ||
  !["localhost", "127.0.0.1", "::1", "vmix-demo-db"].includes(parsed.hostname)
) {
  throw new Error("Demo seed only targets a local *_demo database.");
}

const prisma = new PrismaClient();

const DEMO_TEAMS = [
  {
    name: "Garuda Esport",
    alias: "GRD",
    players: ["Raka", "Dimas", "Arif", "Yoga", "Bima"],
  },
  {
    name: "Nusantara Five",
    alias: "NSF",
    players: ["Naufal", "Fajar", "Hendra", "Bagas", "Ilham"],
  },
  {
    name: "Karsa Squad",
    alias: "KRS",
    players: ["Alya", "Putra", "Rizky", "Tegar", "Zidan"],
  },
  {
    name: "Bintang Gaming",
    alias: "BTG",
    players: ["Farhan", "Galih", "Indra", "Lutfi", "Vino"],
  },
];

async function main() {
  const existing = await prisma.team.count();
  if (existing > 0) {
    console.log(`Demo teams already exist (${existing}); skipping seed.`);
    return;
  }

  for (const team of DEMO_TEAMS) {
    await prisma.team.create({
      data: {
        name: team.name,
        alias: team.alias,
        players: {
          create: team.players.map((name) => ({ name })),
        },
      },
    });
  }
  console.log(`Seeded ${DEMO_TEAMS.length} fictional MLBB demo teams.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
