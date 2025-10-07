export interface PostOfficeDto {
    name: string;
    organization: string;
    code: string;
    description?: string;
    isActive: boolean;   
  }
  export interface PutOfficeDto  extends PostOfficeDto {
    id: string;  
  }
  export interface GetOfficeDto extends PutOfficeDto {
    createdAt: string;
    updatedAt: string;
  }
  