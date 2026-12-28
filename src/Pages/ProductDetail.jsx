import { useLocation, useNavigate } from "react-router";

const ProductDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  console.log(location);

  const { name, price, catagory, description } = location.state;

  return (
    <section className="flex flex-col w-full content-center">
      <div className="flex flex-col text-center content-center">
        <h1>Product Detail</h1>
        <h2 className="text-2xl font-extrabold">Product Name : {name}</h2>
        <p>Catagory : {catagory}</p>
        <p>
          Price : <strong>${Number(price).toFixed(2)}</strong>
        </p>
        <p>Description : {description}</p>
        <button
          className=" bg-amber-950 text-white"
          onClick={() => navigate(-1)}
        >
          Go To Back
        </button>
      </div>
    </section>
  );
};

export default ProductDetail;
