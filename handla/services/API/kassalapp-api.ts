import { ProductResource } from "../../types/openAPI-types/kassalapp.types";

const url = "https://kassal.app/api/v1/products";
const api_key = process.env.EXPO_PUBLIC_KASSALAPP_KEY;

export const getProducts = async (
  pageNumber: number = 1,
  perPage: number = 10,
  q?: string
): Promise<ProductResource[]> => {
  try {
    const params = new URLSearchParams();
    params.set("page", String(pageNumber));
    params.set("per_page", String(perPage));
    if (q) params.set("q", q);

    console.log("Henter fra kassalappen-API");

    const response = await fetch(`${url}?${params.toString()}`, {
      headers: {
        Authorization: `Bearer ${api_key ?? ""}`,
        Accept: "application/json",
      },
    });

    const text = await response.text();
    let data: any;
    try {
      data = text ? JSON.parse(text) : {};
    } catch (err) {
      console.error("Kassalapp returned non-json body:", text);
      return [];
    }

    if (!response.ok) {
      console.error("Kassalapp API error", response.status, data);
      return [];
    }

    return data?.data ?? [];
  } catch (error) {
    console.error("getProducts error:", error);
    return [];
  }
};
