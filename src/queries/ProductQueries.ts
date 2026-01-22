import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../services/ProductService";

export const useProducts = () => {
  return useQuery({
    queryKey: ["getProducts"],
    queryFn: () => ProductService.getProducts(),
  });
};

export const useProduct = (id) => {
  return useQuery({
    queryKey: ["getProductById"],
    queryFn: () => ProductService.getProduct(id),
  });
};
