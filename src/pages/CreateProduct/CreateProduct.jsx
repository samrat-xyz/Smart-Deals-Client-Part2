import axios from "axios";
import React from "react";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";

function CreateProduct() {
    const {user} = useAuth()
  const handleSubmit = (e) => {
    e.preventDefault();
    const buyerName = e.target.buyer_name.value;
    const buyer_email = e.target.buyer_email.value;
    const buyer_image = e.target.buyer_image.value;
    const bid_price = e.target.bid_price.value;
    const contact_info = e.target.contact_info.value;
    console.log(buyerName, buyer_email, buyer_image, bid_price, contact_info);
    const productDetails = {
      buyerName,
      buyer_email,
      buyer_image,
      bid_price,
      contact_info,
      photo:user.photoURL,
      name : user.displayName
    };
    axios
      .post("http://localhost:3030/products", productDetails)
      .then((data) => {
        console.log(data.data);
        if (data.data.insertedId) {
          Swal.fire({
            title: "Product Created Successfully!",
            icon: "success",
            draggable: true,
          });
        }
      });
  };
  return (
    <div className="my-8">
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-gray-50 p-8 rounded-2xl shadow"
      >
        <h2 className="text-2xl font-semibold text-center mb-6">
          Give Seller Your Offered Price
        </h2>

        {/* Buyer Name & Email */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            name="buyer_name"
            placeholder="Your name"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="email"
            name="buyer_email"
            placeholder="Your email"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Image URL */}
        <input
          type="url"
          name="buyer_image"
          placeholder="https://...your_img_url"
          className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* Price */}
        <input
          type="number"
          name="bid_price"
          placeholder="Enter your price"
          required
          className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* Contact Info */}
        <input
          type="text"
          name="contact_info"
          placeholder="e.g. +1-555-1234"
          className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="border border-purple-500 text-purple-500 px-5 py-2 rounded-lg hover:bg-purple-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateProduct;
