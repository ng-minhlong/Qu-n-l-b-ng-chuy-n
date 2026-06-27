import { defineConfig } from "prisma/config"
import * as dotenv from "dotenv"

// Load environment variables from your .env file
dotenv.config()

export default defineConfig({
  schema: "./prisma/schema.prisma",

  migrations: {
    path: "./prisma/migrations"
  },

  datasource: {
    url: process.env.DATABASE_URL
  }
})