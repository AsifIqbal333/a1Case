import React, { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: fake success if email includes @, else error
    if (email.includes("@")) {
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className="w-full bg-[#ededed] py-24 flex flex-col items-center justify-center">
      <div className="max-w-2xl w-full flex flex-col items-center">
        <p className="text-2xl md:text-3xl text-center text-gray-800 font-poppins mb-8">
          Sign up to our Newsletter and get the discount code.
        </p>
        <form
          className="w-full flex flex-col md:flex-row items-center justify-center gap-4"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            name="newsletter_email"
            placeholder="sample@mail.com"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="flex-1 min-w-0 px-6 py-3 rounded-md bg-white text-gray-800 text-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          />
          <button
            type="submit"
            className="px-8 py-3 rounded-md bg-black text-white text-lg font-medium hover:bg-gray-900 transition"
          >
            Subscribe
          </button>
        </form>
        <div className="h-8 flex items-center justify-center mt-2">
          {status === "success" && (
            <span className="text-green-600 text-base">You have been successfully Subscribed!</span>
          )}
          {status === "error" && (
            <span className="text-red-600 text-base">Ops! Something went wrong, please try again.</span>
          )}
        </div>
      </div>
    </section>
  );
} 