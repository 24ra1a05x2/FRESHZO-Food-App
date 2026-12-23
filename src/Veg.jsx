
import React from "react";
import "./Veg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast } from "react-toastify";

function Veg() {

  const dispatch = useDispatch();

  // VEGETABLES DATA
  const vegetables = [
    {
      id: 1,
      name: "Tomato",
      price: 30,
      quantity: "500 g",
      details: "Fresh and juicy tomatoes",
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
      id: 2,
      name: "Potato",
      price: 35,
      quantity: "1 kg",
      details: "Farm-fresh potatoes",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500"
    },
    {
      id: 3,
      name: "Onion",
      price: 40,
      quantity: "1 kg",
      details: "Fresh red onions",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500"
    },
    {
      id: 4,
      name: "Carrot",
      price: 50,
      quantity: "500 g",
      details: "Crunchy and nutritious",
      image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
    },
    {
      id: 5,
      name: "Broccoli",
      price: 80,
      quantity: "500 g",
      details: "Rich in fibre and vitamins",
      image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
    },
    {
      id: 6,
      name: "Cabbage",
      price: 35,
      quantity: "1 piece",
      details: "Fresh green cabbage",
      image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500"
    },
    {
      id: 7,
      name: "Cauliflower",
      price: 45,
      quantity: "1 piece",
      details: "Fresh and clean cauliflower",
      image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500"
    },
    {
      id: 8,
      name: "Capsicum",
      price: 60,
      quantity: "500 g",
      details: "Fresh green capsicum",
      image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500"
    },
    {
      id: 9,
      name: "Red chillies",
      price: 20,
      quantity: "250 g",
      details: "Fresh Red chillies",
      image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500"
    },
    {
      id: 10,
      name: "Cucumber",
      price: 30,
      quantity: "500 g",
      details: "Fresh and hydrating",
      image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500"
    },
    {
      id: 11,
      name: "Brinjal",
      price: 40,
      quantity: "500 g",
      details: "Fresh purple brinjal",
      image: "https://2.wlimg.com/product_images/bc-full/2025/8/14740113/fresh-brinjal-1754569785-8254153.jpeg"
    },
    {
      id: 12,
      name: "Spinach",
      price: 25,
      quantity: "1 bunch",
      details: "Fresh leafy greens",
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500"
    },
    {
      id: 13,
      name: "Beetroot",
      price: 35,
      quantity: "500 g",
      details: "Fresh and nutritious beetroot",
      image: "https://www.openbusiness.ru/upload/iblock/68c/j1nauc5nkrpbztyk3jls02tstgbce6q3/118.jpg"
    },
    {
      id: 14,
      name: "Bitter Gourd",
      price: 40,
      quantity: "500 g",
      details: "Fresh green bitter gourd",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bitter_gourd.jpg"
    },
    {
      id: 15,
      name: "Ladies Finger",
      price: 45,
      quantity: "500 g",
      details: "Tender and fresh",
      image: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500"
    },
    {
      id: 16,
      name: "Pumpkin",
      price: 40,
      quantity: "1 kg",
      details: "Fresh yellow pumpkin",
      image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500"
    },
    {
      id: 17,
      name: "Bottle Gourd",
      price: 35,
      quantity: "1 piece",
      details: "Fresh and tender bottle gourd",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bottle_gourd_Vegetable.jpg"
    },
    {
      id: 18,
      name: "Curry Leaves",
      price: 15,
      quantity: "1 bunch",
      details: "Fresh aromatic curry leaves",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Fresh_curry_leaves.jpg"
    },
    {
      id: 19,
      name: "Methi Leaves",
      price: 20,
      quantity: "1 bunch",
      details: "Fresh green fenugreek leaves",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Methi_leaves.jpg"
    },
    {
      id: 20,
      name: "Sweet Corn",
      price: 50,
      quantity: "2 pieces",
      details: "Sweet and tender corn",
      image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500"
    }
  ];

  // ADD TO CART FUNCTION
  function handleAddToCart(item) {

    try {

      if (!item) {

        toast.warning("Please select a vegetable!", {
          autoClose: 5000
        });

        return;
      }

      dispatch(addToCart(item));

      toast.success(`${item.name} added to cart successfully! 🥬`, {
        autoClose: 5000
      });

    } catch (error) {

      toast.error("Unable to add product to cart!", {
        autoClose: 5000
      });

      console.error("Add to cart error:", error);

    }
  }

  return (

    <div className="veg-container">

      {/* VEGETABLE HEADING */}
      <div className="veg-heading">

        <h1>Fresh Vegetables</h1>

        <p>
          Farm-fresh vegetables for healthy everyday cooking.
        </p>

      </div>

      {/* VEGETABLE PRODUCTS */}
      <div className="veg-grid">

        {vegetables.map((item) => (

          <div className="veg-card" key={item.id}>

            {/* PRODUCT IMAGE */}
            <div className="veg-image">

              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.target.src =
                    "https://placehold.co/500x350?text=Image+Not+Available";
                }}
              />

            </div>

            {/* PRODUCT DETAILS */}
            <div className="veg-details">

              <h3>{item.name}</h3>

              <p>{item.details}</p>

              <span className="veg-quantity">
                {item.quantity}
              </span>

              {/* PRICE AND CART BUTTON */}
              <div className="veg-footer">

                <h3>₹{item.price}</h3>

                <button
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Veg;
