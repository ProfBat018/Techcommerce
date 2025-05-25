import useSWR from "swr";
import { getCards } from "@/services/billingService";
import { CardResponse } from "@/types/responseDTOs";

export const useCards = () => {
  const { data, error, isLoading, mutate } = useSWR<CardResponse[]>("cards", getCards);

  return {
    cards: data || [],
    isLoading,
    isError: error,
    mutateCards: mutate,
  };
};
