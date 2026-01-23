import { api } from "../api/axiosApi";
import { API_ENDPOINTS } from "../api/endpoints";
import { apiToProductMapper } from "../utils/apiMapper";

// https://medium.com/@ryanmambou/react-axios-building-a-centralized-http-service-for-your-react-application-1bbab184627a

export class ProductService {
  static getProducts = async () => {
    const response = await api.get(API_ENDPOINTS.getAll());
    return response.data;
  };

  static getProduct = async (id) => {
    const response = await api.get(`${API_ENDPOINTS.getById(id)}`);
    return response.data;
  };

  static addProduct = async ({data}) =>{
    const response = await api.post(API_ENDPOINTS.create(),data)
    return response.data
  }
}
