import { Link, useParams, useNavigate } from "react-router";

const Product = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Apple",
      catagory: "fruit",
      description: "Apple Description",
      price: 10,
    },
    {
      id: 2,
      name: "Eggs",
      catagory: "dairy",
      description: "Eggs Description",
      price: 20,
    },
    {
      id: 3,
      name: "Orange",
      catagory: "fruit",
      description: "Orange Description",
      price: 13,
    },
    {
      id: 4,
      name: "Garlic",
      catagory: "vegetable",
      description: "Garlic Description",
      price: 6,
    },
    {
      id: 5,
      name: "Milk",
      catagory: "dairy",
      description: "Milk Description",
      price: 120,
    },
  ];

  const product = products.find((p) => p.id === Number(productId));
  console.log(product);

  const navigateData = () => {
    navigate("/productDetail", {
      state: product,
    });
  };

  return (
    <section className="productContainer">
      <div className="flex gap-3 font-bold text-lg w-full justify-center p-5 ">
        {products.map((pro) => (
          <Link
            className="bg-amber-300 rounded-2xl p-2"
            to={`/product/${pro.id}`}
          >
            Product: 0{pro.id}
          </Link>
        ))}
      </div>

      {productId ? (
        <>
          <h2 className="text-3xl font-bold">Product : {product.name}</h2>
          <button onClick={navigateData} className="link btn">
            Click Here! To see the product Details
          </button>
        </>
      ) : (
        <h3 className="text-2xl font-extrabold">Product Not Found</h3>
      )}
    </section>
  );
};

export default Product;
