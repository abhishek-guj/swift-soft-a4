import axios from "axios"
import { BASE_URL } from "./endpoints";


// https://medium.com/@ryanmambou/react-axios-building-a-centralized-http-service-for-your-react-application-1bbab184627a

export const api = axios.create({
    baseURL: BASE_URL,
})