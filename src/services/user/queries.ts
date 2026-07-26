import { useQuery } from "@tanstack/react-query";
import { getUsers } from "./api";

export const useUsersInfo = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 1000 * 60 * 10,
  });
};
