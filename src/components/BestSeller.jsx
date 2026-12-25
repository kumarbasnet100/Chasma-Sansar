import React from "react";
import Cards from "./Cards";
import { DataContext } from "../context/DataContext";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

function BestSeller() {
  const { products } = useContext(DataContext);

  // Show only the first 3 products
  const limitedProducts = products.slice(0, 6);

  return (
    <div className="">
      <div className="flex  justify-between lg:items-center flex-col lg:flex-row">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-[2.5rem]">
            Optic Odyssey A <br />{" "}
            <span className="font-normal text-gradient">
              Clearer Perspective
            </span>
          </h2>
        </div>
        <p className="text-base text-gray-700 md:w-[500px] w-full mt-3">
          Embark on an optical journey that transcends mere vision; Optic
          Odyssey is an immersive exploration into the multifaceted world of
          eyewear.
        </p>
        <Link
          to="/products"
          className="btn-gradient text-white font-semibold py-3 px-6 mt-3 rounded-xl flex items-center gap-2 whitespace-nowrap shadow-lg hover:shadow-glow transition-all duration-300"
        >
          <Search size={18} /> Show Products
        </Link>
      </div>
      <div className="flex flex-row flex-wrap justify-between gap-y-14 mt-20">
        {limitedProducts.map((product) => (
          <Cards key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default BestSeller;
