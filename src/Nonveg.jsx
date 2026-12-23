
import React from "react";
import "./NonVeg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast } from "react-toastify";

function NonVeg() {

  // REDUX DISPATCH
  const dispatch = useDispatch();

  // NON-VEG PRODUCTS
  const nonVegItems = [
    {
      id: 21,
      name: "Chicken Curry Cut",
      price: 180,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 22,
      name: "Boneless Chicken",
      price: 250,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 23,
      name: "Chicken Breast",
      price: 220,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500"
    },
    {
      id: 24,
      name: "Chicken Drumsticks",
      price: 200,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    },
    {
      id: 25,
      name: "Chicken Wings",
      price: 190,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },
    {
      id: 26,
      name: "Mutton Curry Cut",
      price: 450,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=500"
    },
    {
      id: 27,
      name: "Mutton Boneless",
      price: 520,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=500"
    },
    {
      id: 28,
      name: "Fish Rohu",
      price: 180,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
      id: 29,
      name: "Fish Katla",
      price: 200,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
      id: 30,
      name: "Salmon Fish",
      price: 350,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    },
    {
      id: 31,
      name: "Prawns",
      price: 280,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 32,
      name: "Large Prawns",
      price: 350,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },
    {
      id: 33,
      name: "Crab",
      price: 300,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },
    {
      id: 34,
      name: "Pomfret Fish",
      price: 320,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
      id: 35,
      name: "Country Chicken",
      price: 350,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500"
    },
    {
      id: 36,
      name: "Duck Meat",
      price: 300,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 37,
      name: "Chicken Liver",
      price: 120,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 38,
      name: "Chicken Keema",
      price: 230,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 39,
      name: "Eggs",
      price: 75,
      quantity: "6 pieces",
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
    },
    {
      id: 40,
      name: "Country Eggs",
      price: 100,
      quantity: "6 pieces",
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500"
    }
  ];

  // ADD TO CART FUNCTION
  const handleAddToCart = (item) => {

    try {

      if (!item) {

        toast.warning("Please select a Non-Veg product!", {
          autoClose: 5000
        });

        return;
      }

      dispatch(addToCart(item));

      toast.success(
        `${item.name} added to cart successfully! 🍗`,
        {
          autoClose: 5000
        }
      );

    } catch (error) {

      toast.error("Unable to add product to cart!", {
        autoClose: 5000
      });

      console.error("Add to cart error:", error);

    }

  };

  return (

    <div className="veg-container">

      {/* PAGE HEADING */}
      <h2 className="page-title">
        Fresh Non-Veg Items
      </h2>

      {/* NON-VEG PRODUCTS */}
      <div className="veg-grid">

        {nonVegItems.map((item) => (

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

              <p>{item.quantity}</p>

              {/* PRICE AND ADD TO CART */}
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

export default NonVeg;
