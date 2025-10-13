import { ProductResource } from "../../types/openAPI-types/kassalapp.types";

const url = "https://kassal.app/api/v1/products";
// TODO
// APIKEY burde brukes i et mellomapi eid av oss, slik at APIKEY IKKE LIGGER HOS KLIENT. 
// EXPO_PUBLIC env variabler blir lagt til i buildfiler og tilgjengelig hos endebruker!
const api_key = process.env.EXPO_PUBLIC_KASSALAPP_KEY;

export const getProducts = async (
  pageNumber: number = 1
): Promise<ProductResource[]> => {
  try {
    console.log(api_key);
    const response = await fetch(`${url}?page=${pageNumber}`, {
      headers: {
        Authorization: `Bearer ${api_key}`,
      },
    });
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
