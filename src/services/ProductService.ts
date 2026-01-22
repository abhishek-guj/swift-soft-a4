import { api } from "../api/axiosApi";
import { API_ENDPOINTS } from "../api/endpoints";
import { apiToProductMapper } from "../utils/apiMapper";

// https://medium.com/@ryanmambou/react-axios-building-a-centralized-http-service-for-your-react-application-1bbab184627a

export class ProductService {
  static getProducts = async () => {
    const response = await api.get(API_ENDPOINTS.getAll());
    const data = response.data.map(apiToProductMapper);
    return data;
  };

  static getProduct = async (id) => {
    const response = await api.get(`${API_ENDPOINTS.getById(id)}`);
    const data = apiToProductMapper(response.data);
    return data;
  };
}
