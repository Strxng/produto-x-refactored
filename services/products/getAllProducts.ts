import { apiBaseUrl } from "@/configs/environment";
import { IProduct } from "@/models/Product";

export const getAllProducts = async (search: string) => {
  let url = `${apiBaseUrl}/products?`

  if (search) {
    url += new URLSearchParams({
      search,
    }).toString()
  }

  const response = await fetch(url)

  const produtos: IProduct[] = await response.json();

  const mappedProdutos = produtos.map((p) => ({
    ...p,
    coord_x: + p.coord_x,
    coord_y: +p.coord_y,
    coord_z: +p.coord_z
  }))

  return mappedProdutos
};


// import { IProduct } from "@/models/Product";

// export const getAllProducts = async (search: string) => {
//   const produtos: IProduct[] = [
//     {
//       "id": "afd4833a-1fb4-45d0-b15d-0a3860511100",
//       "nome": "Produto A",
//       "imagem": "https://i.imgur.com/wpxPafK.jpeg",
//       "preco": 2,
//       "prateleira": 2,
//       "coord_x": -0.3,
//       "coord_y": 0.9,
//       "coord_z": 0.2
//     },
//     {
//       "id": "d25fca85-2943-4c8a-bb15-98a78048325c",
//       "nome": "Produto B",
//       "imagem": "https://i.imgur.com/uF0ZewR.jpeg",
//       "preco": 2,
//       "prateleira": 3,
//       "coord_x": -0.3,
//       "coord_y": 1.3,
//       "coord_z": 10.2
//     }
//   ]

//   return produtos
// };