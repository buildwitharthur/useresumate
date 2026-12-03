import { migrate } from "drizzle-orm/postgres-js/migrator";

import { connection, db } from "./index";

try {
  await migrate(db, { migrationsFolder: "./drizzle" });
} finally {
  await connection.end();
}
