import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@/lib/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { nextCookies } from "better-auth/next-js";

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  port: Number(process.env.DATABASE_PORT),
  connectionLimit: 10,
});

const prisma = new PrismaClient({
  adapter,
});

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "mysql",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 1, // 1 days
    updateAge: 60 * 60 * 24, // 1 day
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5, // 5 minutes
    },
  },
  // Rate limiting configuration
  rateLimit: {
    enabled: true,
    window: 60, // 60 seconds window
    max: 100, // Default max requests per window
    // Custom rules for auth endpoints
    customRules: {
      // Stricter limit for sign-in (brute force protection)
      "/auth/login/*": {
        window: 60,
        max: 5, // 5 attempts per minute
      },
      // Stricter limit for sign-up (spam protection)
      "/auth/register/*": {
        window: 60,
        max: 3, // 3 attempts per minute
      },
      // Stricter limit for password reset
      "/auth/forgot-password": {
        window: 60,
        max: 3,
      },
      "/auth/reset-password": {
        window: 60,
        max: 3,
      },
    },
    storage: "memory", // Use in-memory storage (for single instance)
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    facebook: {
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    },
  },
  plugins: [nextCookies()],
});
