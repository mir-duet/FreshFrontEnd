// src/infrastructure/repositories/OrganizationRepository.ts
import { BaseRepository } from "@/infrastructure/repositories/BaseRepository";
import { IOrganizationGetDto, IOrganizationPostDto, IOrganizationPutDto } from "@/domain/organization";

export class OrganizationRepository extends BaseRepository<IOrganizationGetDto, IOrganizationPostDto, IOrganizationPutDto> {
  constructor() {
    super("api/Organization");
  }
}