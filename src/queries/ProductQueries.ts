import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../services/ProductService";

export const useProducts = () => {
  const {data,isLoading,error} = useQuery({
    queryKey: ["getProducts"],
    queryFn: () => ProductService.getProducts(),
  });
    return {data,isLoading,error}
};
