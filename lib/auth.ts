import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../drizzle/db"; // <-- IMPORTANT
import { account, session, user, verification } from "../drizzle/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema:{
      user,
      account,
      session,
      verification,
    },
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
});