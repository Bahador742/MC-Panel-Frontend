import { useQuery } from "@tanstack/react-query";
import { getQuickActions, getServerIP, getStartScript } from "./api";

export const useServerIP = () => {
  return useQuery({
    queryKey: ["serverip"],
    queryFn: getServerIP,
  });
};

export const useStartScript = () => {
  return useQuery({
    queryKey: ["startscript"],
    queryFn: getStartScript,
  });
};


export const useQuickActions = (userId: number) => {
  return useQuery({
    queryKey: ["quickactions"],
    queryFn: ()=> getQuickActions(userId),
    
  });
};
