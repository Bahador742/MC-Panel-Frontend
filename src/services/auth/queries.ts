import { useQuery } from "@tanstack/react-query";
import { me } from "./api";

export const useUserInfo = () => {
  return useQuery({
    queryKey: ["me"],
    queryFn: me,
    staleTime: 1000 * 60 * 15,
  });
};
