import ItemCount from "./ItemCount";

function ItemDetalles({ producto }) {
  return (
    <div>
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>
      <p>Precio: ${producto.precio}</p>
      <ItemCount />
    </div>
  );
}

export default ItemDetalles;
