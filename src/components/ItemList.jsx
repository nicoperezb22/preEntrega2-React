import { Link } from "react-router-dom";

function ItemList({ productos }) {
  return (
    <ul>
      {productos.map((producto) => (
        <li key={producto.id}>
          <Link to={`/producto/${producto.id}`}>
            {producto.nombre} - ${producto.precio}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;
