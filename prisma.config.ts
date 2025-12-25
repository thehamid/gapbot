import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma", // مسیر فایل اسکیمای شما
  datasource: {
    url: env("DATABASE_URL"),
  },
});
