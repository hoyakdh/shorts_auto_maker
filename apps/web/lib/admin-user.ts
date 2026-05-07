import { db } from "@shorts/db";

export async function getDemoAdminUser() {
  return db.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Demo Admin",
      role: "ADMIN",
    },
  });
}
