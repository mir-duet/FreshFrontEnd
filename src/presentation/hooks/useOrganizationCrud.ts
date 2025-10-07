// src/presentation/hooks/useOrganizationCrud.ts
import { useCrudForm } from "@/presentation/hooks/useCrudForm";
import { IOrganizationGetDto, IOrganizationPostDto, IOrganizationPutDto } from "@/domain/organization";
import { container } from "@/infrastructure/container";
import { OrganizationSchema } from "@/application/validation/organizationSchema";

export function useOrganizationCrud() {
  return useCrudForm<IOrganizationGetDto, IOrganizationPostDto, IOrganizationPutDto>({
    getDatasDB: async () => {
      return await container.organizationService.getOrganizations();
    },
    getDataDB: async (id: string) => {
      return await container.organizationService.getOrganizationById(id);
    },
    createDB: async (org: IOrganizationPostDto) => {
      return await container.organizationService.createOrganization(org);
    },
    updateDB: async (id: string, org: IOrganizationPutDto) => {
      return await container.organizationService.updateOrganization(id, org);
    },
    deleteDB: async (id: string) => {
      return await container.organizationService.deleteOrganization(id);
    },
    refreshDB: async () => {
      return await container.organizationService.getOrganizations();
    },
    validationSchema: OrganizationSchema,
  });
}
