// src/application/services/admin/organizationService.ts
import {
  IOrganizationGetDto,
  IOrganizationPostDto,
  IOrganizationPutDto,
  IOrganizationService,
  IOrganizationRepository,
} from "@/domain/organization";

export class OrganizationService implements IOrganizationService {
  constructor(private repository: IOrganizationRepository) {}
  getOrganizations(): Promise<IOrganizationGetDto[]> {
    return this.repository.getAll();
  }
  getOrganizationById(id: string): Promise<IOrganizationGetDto> {
    return this.repository.getById(id);
  }
  createOrganization(org: IOrganizationPostDto): Promise<IOrganizationGetDto> {
    return this.repository.create(org);
  }
  updateOrganization(id: string, org: IOrganizationPutDto): Promise<IOrganizationGetDto> {
    return this.repository.update(id, org);
  }
  deleteOrganization(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
