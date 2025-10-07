// src/infrastructure/container.ts
import { OrganizationRepository } from "./repositories/OrganizationRepository";
import { OrganizationService } from "@/application/services/admin/organizationService";
import { UserRepository } from "./repositories/UserRepository";

const organizationRepository = new OrganizationRepository();
const userRepository = new UserRepository();
// could create UserService like OrganizationService
const organizationService = new OrganizationService(organizationRepository);
export const container = {
  organizationService,
  userRepository,
};
