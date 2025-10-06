import { IProduct } from "@/models/Product";
import { apiBaseUrl } from "@/configs/environment";

export const updateProduct = async (product: IProduct) => {
  const response = await fetch(`${apiBaseUrl}/products/${product.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...product
    })
  });

  return response.json() as Promise<IProduct>
}