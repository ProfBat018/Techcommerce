import useSWR from "swr";
import { getAddresses } from "@/services/authService";
import { AddressResponse } from "@/types/responseDTOs";

export const useAddresses = () => {
  const { data, error, isLoading, mutate } = useSWR<AddressResponse[]>(
    "addresses",
    async () => {
      const res = await getAddresses();
      return res.data;
    }
  );

  return {
    addresses: data || [],
    isLoading,
    isError: error,
    mutateAddresses: mutate,
  };
};
