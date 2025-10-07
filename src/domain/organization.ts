// --- DTOs ---
export interface IOrganizationGetDto {
  id: string;
  name: string;
  code: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IOrganizationPostDto {
  name: string;
  code: string;
  description: string;
  isActive: boolean;
}

export interface IOrganizationPutDto extends IOrganizationPostDto {
  id: string;
  updatedAt: string;
}

// --- Service contract ---
export interface IOrganizationService {
  getOrganizations(): Promise<IOrganizationGetDto[]>;
  getOrganizationById(id: string): Promise<IOrganizationGetDto>;
  createOrganization(org: IOrganizationPostDto): Promise<IOrganizationGetDto>;
  updateOrganization(id: string, org: IOrganizationPutDto): Promise<IOrganizationGetDto>;
  deleteOrganization(id: string): Promise<void>;
}

// --- Repository contract ---
export interface IOrganizationRepository {
  getAll(): Promise<IOrganizationGetDto[]>;
  getById(id: string): Promise<IOrganizationGetDto>;
  create(org: IOrganizationPostDto): Promise<IOrganizationGetDto>;   // returns created entity
  update(id: string, org: IOrganizationPutDto): Promise<IOrganizationGetDto>; // returns updated entity
  delete(id: string): Promise<void>;
}


