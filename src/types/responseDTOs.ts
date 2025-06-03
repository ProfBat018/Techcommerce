
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface LogOutResponse {
  username: string;
}

export interface AddressResponse {
  id: string;
  country: string;
  city: string;
  street: string;
  postalCode: string;
  isDefault: boolean;
}

export interface UserInfoResponse {
  username: string;
  email: string;
  avatarUrl: string;
  roles: string[];
}

export interface CardResponse {
  id: string;
  cardHolder: string;
  isDefault: boolean;
  last4: string;
  cardType: string;
}



export interface CategoryResponseDTO {
  categoryName: string;
  parentCategoryName: string | null;
  displayName: string;
}


export interface Result<T> {
  isSuccess: boolean;
  message: string | null;
  data: T;
}


export interface PaginatedResult<T> extends Result<T[]> {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
