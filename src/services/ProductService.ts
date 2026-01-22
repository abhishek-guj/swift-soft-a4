import { api } from "../api/axiosApi";
import { API_ENDPOINTS } from "../api/endpoints";

// https://medium.com/@ryanmambou/react-axios-building-a-centralized-http-service-for-your-react-application-1bbab184627a

export class ProductService {
  static getProducts = async () => {
    const response = await api.get(API_ENDPOINTS.PRODUCTS);
    return response.data;
  };
}
