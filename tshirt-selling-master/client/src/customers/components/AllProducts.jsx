import axios from "axios";
import React, { useEffect, useState } from "react";
import HomeSectionCard from "./HomeSectionCard";

const AllProducts = () => {
  const [data, setData] = useState([]);
  const fetchData = async () => {
    try {
      const { data } = await axios.get("/products/show-products");
      console.log(data.products);
      setData(data.products);
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <div>AllProducts</div>
      {data.length > 0 &&
        data?.map((item) => {
          return (
            <div>
              <HomeSectionCard name={item.name} />
              description={item.description}
              price={item.price}
              photo={item.photo}
            </div>
          );
        })}
    </div>
  );
};

export default AllProducts;
