import { api } from "./client";
import type { Destination } from "../types";

export const destinationsApi = {
  list: () => api.get<Destination[]>("/destinations"),
};
