export default function ContactPage() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="text-lg text-gray-600 mb-6">
        You can contact us via email at{" "}
        <a href="mailto:info@example.com" className="text-blue-600 underline">
          info@example.com
        </a>
      </p>
      <form className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-md p-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-md p-2"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-md p-2"
          rows={4}
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </div>
  );
}
