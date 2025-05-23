import useSWR from "swr";
import { getProfile } from "@/services/authService";
import { UserInfoResponse } from "@/types/responseDTOs";

export const useProfile = () => {
  const { data, error, isLoading, mutate } = useSWR<UserInfoResponse>(
    "profile",
    async () => {
      const res = await getProfile();
        
      return res.data;
    }
  );

  return {
    profile: data,
    isLoading,
    isError: error,
    mutateProfile: mutate,
  };
};
