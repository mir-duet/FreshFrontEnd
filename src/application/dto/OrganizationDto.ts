export interface PostOrganizationDto {
    name: string;
    code: string;
    description?: string;
    isActive: boolean;   
  }
  export interface PutOrganizationDto  extends PostOrganizationDto {
    id: string;  
  }
  export interface GetOrganizationDto extends PutOrganizationDto {
    createdAt: string;
    updatedAt: string;
  }
  