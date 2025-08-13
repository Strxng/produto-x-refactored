export const getAllProducts = async () => {
  const produtos = [
    {
      id: "1b2e6e20-6c8e-4d2f-ae4e-7f3d6a5e4d01",
      nome: "Arroz Integral 1kg",
      imagem: "https://propao.agilecdn.com.br/2316_1.jpg",
      preco: 12.50,
      unidade_medida: "kg",
      prateleira: 1,
      coord_x: 1.25,
      coord_y: 0.75
    },
    {
      id: "c3a6f220-3e4f-4c2f-917f-5b4dffb17c3e",
      nome: "Feijão Carioca 1kg",
      imagem: "https://afrobrasil.pt/wp-content/uploads/2023/09/feijao-carioca-camil-1.jpg",
      preco: 9.80,
      unidade_medida: "kg",
      prateleira: 1,
      coord_x: 2.15,
      coord_y: 0.80
    },
    {
      id: "a6f5f0e1-df42-44b1-a146-69d3f31e9b28",
      nome: "Macarrão Espaguete 500g",
      imagem: "https://cdn.awsli.com.br/600x700/1775/1775051/produto/217811763/7896417204291-c4mzqp60hv.jpg",
      preco: 5.40,
      unidade_medida: "g",
      prateleira: 2,
      coord_x: 0.90,
      coord_y: 0.60
    },
    {
      id: "f8f6d1f9-7df1-40cb-b14a-d4c67a0a5ed5",
      nome: "Óleo de Soja 900ml",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyfDqx_NaqewurHMyL_eDEeu3Ns4034f1Puw&s",
      preco: 7.25,
      unidade_medida: "ml",
      prateleira: 3,
      coord_x: 1.70,
      coord_y: 0.50
    },
    {
      id: "2a3d0f4c-05dc-4b56-ae07-b89b3eac7f5f",
      nome: "Açúcar Refinado 1kg",
      imagem: "https://goiasatacado.agilecdn.com.br/358_1.jpg",
      preco: 4.30,
      unidade_medida: "kg",
      prateleira: 2,
      coord_x: 2.40,
      coord_y: 0.65
    },
    {
      id: "d3b7c1f4-58d4-4b8b-a462-d9a82bcb7421",
      nome: "Sal Refinado 1kg",
      imagem: "https://www.continente.pt/on/demandware.static/-/Sites-col-master-catalog/default/dwa132d31a/images/col/562/5621157-hero.jpg",
      preco: 3.10,
      unidade_medida: "kg",
      prateleira: 2,
      coord_x: 0.55,
      coord_y: 0.45
    },
    // {
    //   id: "4fbc546f-8357-46c2-b844-3e9ed73bcde0",
    //   nome: "Queijo Mussarela 500g",
    //   imagem: "https://example.com/imagens/queijo-mussarela.jpg",
    //   preco: 22.70,
    //   unidade_medida: "g",
    //   prateleira: 6,
    //   coord_x: 0.85,
    //   coord_y: 0.25
    // }
  ];

  return produtos
};

export default getAllProducts;