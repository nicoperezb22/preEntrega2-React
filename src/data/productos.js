export const productos = [
  {
    id: "1",
    nombre: "Remera",
    categoria: "ropa",
    descripcion: "Remera de algodón",
    precio: 2500,
  },
  {
    id: "2",
    nombre: "Zapatillas",
    categoria: "calzado",
    descripcion: "Zapatillas deportivas",
    precio: 8500,
  },
  {
    id: "3",
    nombre: "Gorra",
    categoria: "accesorios",
    descripcion: "Gorra de verano",
    precio: 1800,
  },
];

export const obtenerProductos = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(productos), 1000);
  });

export const obtenerProductoPorId = (id) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(productos.find((p) => p.id === id)), 1000);
  });
