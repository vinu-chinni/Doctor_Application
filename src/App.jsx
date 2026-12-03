import { useEffect, useState } from "react";

function App() {
  let [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=0")
      .then((res) => res.json())
      .then((data) => {
        let girlsProducts = data.products.filter(
          (p) =>
            p.category === "tops" ||
            p.category === "womens-shoes" ||
            p.category === "womens-bags" ||
            p.category === "womens-dresses"
        );

        setProducts(girlsProducts);
      })
      .catch((error) => console.log(error));
  }, []);

  console.log(products);

  return (
    <div>
      <h1>Girls Fashion Store</h1>

      {products.length > 0 ? (
        products.map((p) => (
          <div key={p.id}>
            <h3>{p.title}</h3>

            <img
              src={p.thumbnail}
              width="150"
              alt={p.title}
            />

            <p>Product ID: {p.id}</p>

            <p>
              Price: ₹{(p.price * 92.94).toFixed(2)}
            </p>

            <p>Category: {p.category}</p>

            <p>Description: {p.description}</p>

            <p>Rating: {p.rating}</p>

            <hr />
          </div>
        ))
      ) : (
        <h2>Products Loading...</h2>
      )}
    </div>
  );
}

export default App;