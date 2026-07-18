import { env } from "../config/env";

export const adminService = {
  verifyCredentials(email: string, password: string): boolean {
    return email.trim().toLowerCase() === env.adminEmail.toLowerCase() && password === env.adminPassword;
  },
};
