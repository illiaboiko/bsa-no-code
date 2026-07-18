import { destinationsRepository } from "../repositories/destinations.repository";

export const destinationsService = {
  getAll() {
    return destinationsRepository.findAll();
  },
};
