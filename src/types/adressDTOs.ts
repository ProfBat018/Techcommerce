export interface CreateAddressRequest
{
    country: string;
    city: string;
    street: string;
    postalCode: string;
    isDefault: boolean;
}

export interface UpdateAddressRequest
{
    addressId: string;
    country: string;
    city: string;
    street: string;
    postalCode: string;
    isDefault: boolean;
}

export interface DeleteAddressRequest
{
    addressId: string;
}