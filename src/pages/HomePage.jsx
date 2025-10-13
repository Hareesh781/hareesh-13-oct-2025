import React, { useState } from 'react';
import data from '../../shopping_cart.json';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [arr, setArr] = useState([]);
  const [elementCount, setElementCount] = useState({});
  const navigate = useNavigate();

  function handleClick(name) {
    if (!arr.includes(name)) {
      setArr((prev) => [...prev, name]);
      setElementCount((prev) => ({
        ...prev,
        [name]: 1,
      }));
    }
  }

  function handleMinus(name) {
    setElementCount((prev) => {
      const newCount = { ...prev };
      if (newCount[name] > 1) {
        newCount[name] -= 1;
      } else {
        delete newCount[name];
        setArr((prevArr) => prevArr.filter((x) => x !== name));
      }
      return newCount;
    });
  }

  function handleAdd(name) {
    setElementCount((prev) => ({
      ...prev,
      [name]: (prev[name] || 0) + 1,
    }));
  }

  return (
    <div className="p-4">
      <div className="flex justify-between">
        <div className="text-4xl text-yellow-500">
          shop <span className="text-green-400">++</span>
        </div>
        <img
          src="/cart_icon.svg"
          alt="cart"
          className="w-10 h-10"
        />
      </div>
      <hr />

      <div className="grid grid-cols-4 gap-3 mt-8">
        {data.cart.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-[200px] h-[200px] flex flex-col gap-2 p-2 border border-black rounded-md bg-amber-300">
              <div className="font-bold">{item.name}</div>
              <div>{item.description}</div>
              <div>${item.price}</div>
            </div>
            {!arr.includes(item.name) ? (
              <button
                className="p-2 bg-blue-500 text-white rounded-md h-8"
                onClick={() => handleClick(item.name)}
              >
                Add to cart
              </button>
            ) : (
              <div className="flex items-center justify-between w-24">
                <button
                  className="w-6 h-6 font-extrabold bg-blue-400 rounded-md text-center"
                  onClick={() => handleMinus(item.name)}
                >
                  -
                </button>
                <div>{elementCount[item.name]}</div>
                <button
                  className="w-6 h-6 font-extrabold bg-blue-400 rounded-md text-center"
                  onClick={() => handleAdd(item.name)}
                >
                  +
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-4">
        <button
          className="p-2 bg-blue-300 border rounded-md"
          onClick={() => navigate('/next')}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default HomePage;
