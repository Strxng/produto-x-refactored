import { IProduct } from "@/models/Product";

export const getAllProducts = async (search: string) => {
  let url = "http://192.168.1.69:8000/products?"

  if (search) {
    url += new URLSearchParams({
      search,
    }).toString()
  }

  const response = await fetch(url)

  const produtos: IProduct[] = await response.json();

  return produtos
};

export default getAllProducts;