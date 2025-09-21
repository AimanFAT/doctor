export default function HomePage() {
  return (
    <div className="text-center">
      <img
        src="https://via.placeholder.com/1200x400"
        alt="Front Banner"
        className="w-full rounded-2xl shadow-md mb-6"
      />
      <h2 className="text-3xl font-bold mb-4">Welcome to My Website</h2>
      <p className="text-lg text-gray-600">
        This is a simple Next.js 15 + TypeScript + TailwindCSS website.
      </p>
    </div>
  );
}
