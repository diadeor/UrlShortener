import { config } from "dotenv";

config({ quiet: true });

export const { PORT, DB_URL, JWT_SECRET, JWT_EXPIRES_IN } = process.env;
