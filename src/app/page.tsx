import Image from "next/image";

const products = [
  { id: 1, name: "Fresh Bread", img: "/images/sp.jpg", price: "$3" },
  { id: 2, name: "Chocolate Cake", img: "/images/cacke.jpg", price: "$15" },
  { id: 3, name: "Cupcake", img: "/images/nice.jpg", price: "$5" },
  { id: 4, name: "Croissant", img: "/images/girl.jpg", price: "$4" },
];

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Welcome to Our Bakery Shop</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {products.map((item) => (
          <div key={item.id} className="p-4 text-center rounded-lg border shadow">
            <Image
              src={item.img}
              alt={item.name}
              width={300}
              height={200}
              className="mb-4 mx-auto rounded-lg"
            />
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-700">{item.price}</p>
            <button className="mt-2 px-4 py-2 text-white bg-pink-600 rounded hover:bg-pink-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
