import React from "react";

import data from "../../shopping_cart.json";

const Next = () => {
  return (
    <>
      <div>
        <div className="flex justify-between ">
          <div className="text-4xl text-yellow-500">
            shop <span className="text-green-400">++</span>
          </div>
          <img
            src="../home/hari/reviewoct13/my-project/public/cart_icon.svg"
            alt=""
          />
        </div>
        <hr />

        <div className="flex flex-col gap-4">
          {data["cart"].map((cart) => (
            <div className="flex justify-between bg-yellow-600 gap-2">
              <div>{cart.name}</div>
              <div>{cart.price}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Next;
