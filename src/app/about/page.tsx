import Image from "next/image";

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">About Us</h1>
      <Image
        src="/images/about.jpg"
        alt="Bakery"
        width={800}
        height={400}
        className="mb-6 rounded-lg shadow"
      />
      <p className="text-lg">
        We are a family-owned bakery shop providing fresh bread, cakes, and pastries.
        Our mission is to spread joy with delicious baked goods made with love.
      </p>
    </div>
  );
}
