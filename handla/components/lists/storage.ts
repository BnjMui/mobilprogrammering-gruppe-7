import AsyncStorage from "@react-native-async-storage/async-storage";
import { Shoppinglist } from "../../types/typesForLists";

export type StoredShoppingList = Shoppinglist & { createdAt: number };

export const STORAGE_KEY = "handla.shoppinglists";

type UnknownProduct = {
  id?: unknown;
  name?: unknown;
  quantity?: unknown;
  price?: unknown;
  onList?: unknown;
};

type UnknownShoppingList = {
  id?: unknown;
  name?: unknown;
  products?: unknown;
  createdAt?: unknown;
};

const sanitizeProduct = (product: UnknownProduct) => {
  const id = typeof product.id === "string" ? product.id : null;
  const name = typeof product.name === "string" ? product.name : null;
  const qty =
    typeof product.quantity === "number"
      ? product.quantity
      : typeof product.quantity === "string"
      ? Number(product.quantity)
      : null;

  if (!id || !name || !qty || Number.isNaN(qty)) {
    return null;
  }

  return {
    id,
    name,
    quantity: qty,
    price: typeof product.price === "number" ? product.price : undefined,
    onList:
      typeof product.onList === "boolean" ? product.onList : true,
  };
};

export const sanitizeShoppingLists = (
  value: unknown
): StoredShoppingList[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const {
        id,
        name,
        products,
        createdAt,
      } = item as UnknownShoppingList;

      if (typeof id !== "string" || typeof name !== "string") {
        return null;
      }

      if (!Array.isArray(products)) {
        return null;
      }

      const sanitizedProducts = products
        .map((product) =>
          product && typeof product === "object"
            ? sanitizeProduct(product as UnknownProduct)
            : null
        )
        .filter(
          (
            product
          ): product is StoredShoppingList["products"][number] =>
            product !== null
        );

      return {
        id,
        name,
        products: sanitizedProducts,
        createdAt:
          typeof createdAt === "number" ? createdAt : Date.now(),
      };
    })
    .filter(
      (list): list is StoredShoppingList => list !== null
    );
};

export const loadShoppingLists = async (): Promise<
  StoredShoppingList[]
> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return sanitizeShoppingLists(parsed);
  } catch (error) {
    console.warn("Kunne ikke parse lagrede handlelister:", error);
    return [];
  }
};

export const saveShoppingLists = async (
  lists: StoredShoppingList[]
) => {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(lists)
  );
};

export const generateId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random()
    .toString(16)
    .slice(2)}`;
