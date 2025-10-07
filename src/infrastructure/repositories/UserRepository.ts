// src/infrastructure/repositories/UserRepository.ts
import { BaseRepository } from "@/infrastructure/repositories/BaseRepository";

export interface IUserGetDto {
  id: string;
  username: string;
  email: string;
}

export interface IUserPostDto {
  username: string;
  email: string;
  password: string;
}

export interface IUserPutDto {
  id: string;
  username: string;
  email: string;
}

export interface IUserRepository
  extends BaseRepository<IUserGetDto, IUserPostDto, IUserPutDto> {}

export class UserRepository
  extends BaseRepository<IUserGetDto, IUserPostDto, IUserPutDto>
  implements IUserRepository
{
  constructor() {
    super("/users");
  }
}
