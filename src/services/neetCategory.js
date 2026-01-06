import axios from "axios";
import { BASE_URL } from "../constants";
import  getHeaders from "../constants/headers";

export const getNeetCategory = () => {
  return axios({
    method: "get",
    url: BASE_URL + "neet-category",
    headers: getHeaders(),
  });
};
