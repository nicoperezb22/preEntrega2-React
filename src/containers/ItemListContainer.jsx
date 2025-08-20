import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { obtenerProductos } from "../data/productos";
import ItemList from "../components/ItemList";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { categoriaId } = useParams();

  useEffect(() => {
    obtenerProductos().then((res) => {
      if (categoriaId) {
        setItems(res.filter((item) => item.categoria === categoriaId));
      } else {
        setItems(res);
      }
    });
  }, [categoriaId]);

  return (
    <div>
      <h2>Catálogo de productos</h2>
      <ItemList productos={items} />
    </div>
  );
}

export default ItemListContainer;
