import { useMutation, useQuery } from "@tanstack/react-query";
import { ProductService } from "../services/ProductService";
import queryClient from "../api/queryClient";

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
export const useCreateProduct = () => {
  return useMutation({
    mutationFn: (data)=>ProductService.addProduct(data),
    onSuccess:()=>queryClient.invalidateQueries({queryKey:"getProducts"}) ,
  });
};
