import { useEffect, useState } from "react";
const ProductForm = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    id: 0,
    title: "",
    price: 0,
    description: "",
    category: "",
    image: "",
  });
  useEffect(() => {
      {initialData && (setFormData(initialData));
    }
  }, [initialData]);
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };
  const SubmitHandler = (e) => {
    e.preventDefault();
    onSubmit(formData);
    {
      !initialData &&
        setFormData({
          id: "0",
          title: "",
          price: "0",
          description: "",
          category: "",
          image: "",
        });
    }
  };
  return (
    <form onSubmit={SubmitHandler} className="text-center py-5">
      <input
        name="id"
        type="number"
        value={formData.id}
        onChange={changeHandler}
        placeholder="Id"
        className="border p-2 m-2"
        required
      />
      <input
        name="title"
        value={formData.title}
        onChange={changeHandler}
        placeholder="Title"
        className="border p-2 m-2"
        required
      />
      <input
        name="price"
        value={formData.price}
        onChange={changeHandler}
        type="number"
        placeholder="Price"
        className="border p-2 m-2"
        required
      />
      <input
        name="description"
        value={formData.description}
        onChange={changeHandler}
        placeholder="Description"
        className="border p-2 m-2"
        required
      />
      <input
        name="category"
        value={formData.category}
        onChange={changeHandler}
        placeholder="Category"
        className="border p-2 m-2"
        required
      />
      <input
        name="image"
        value={formData.image}
        onChange={changeHandler}
        placeholder="Image URL"
        className="border p-2 m-2"
        required
      />
      <br />
      <button className="bg-blue-600 text-white px-4 py-2 mt-3 cursor-pointer">
        {initialData ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;
