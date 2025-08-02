import { trpc } from "./utils/trpc";

function App() {
  const categoryQuery = trpc.category.list.useQuery();
  const productQuery = trpc.product.list.useQuery();

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Categories</h2>
      {categoryQuery.isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {categoryQuery.data?.map((c) => (
            <li key={c.id}>{c.name}</li>
          ))}
        </ul>
      )}

      <h2>Products</h2>
      {productQuery.isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {productQuery.data?.map((p) => (
            <li key={p.id}>
              {p.name} - ₹{p.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
