import axios from "axios";
import { BASE_URL } from "../constants";
import getHeaders from "../constants/headers";

export const getAllUserFiles = () => {
  return axios({
    method: "get",
    url: BASE_URL + "user-file",
    headers: getHeaders(),
  });
};