"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export default function Contact() {
const [form, setForm] = useState({ name: "", email: "", message: "" });
const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
    setForm({ ...form, [e.target.name]: e.target.value });
};

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const res = await fetch("https://formspree.io/f/xbgowwlw", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(form),
});

if (res.ok) {
setStatus("sent");
setForm({ name: "", email: "", message: "" });
} else {
setStatus("error");
}
};

return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-800">
    <div className="max-w-2xl mx-auto px-6">
        <div className="mb-12 text-center">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">
            Let's Talk
        </p>
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Contact</h2>
        {/* <p className="mt-4 text-slate-500 dark:text-slate-400">
            Ada project yang menarik? Atau hanya ingin ngobrol? Kirimkan pesan.
        </p> */}
        </div>

        <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-8 space-y-6"
        >
        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Name
            </label>
            <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="full name"
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 placeholder-slate-400 text-sm"
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Email
            </label>
            <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-whitefocus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 placeholder-slate-400 text-sm"
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Message
            </label>
            <textarea
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="your message"
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 placeholder-slate-400 text-sm resize-none"
            />
        </div>

        <button
            type="submit"
            disabled={status === "sending"}
            className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors"
        >
            {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "sent" && (
            <p className="text-center text-green-600 font-medium text-sm">
            Pesan terkirim! Terima kasih
            </p>
        )}
        {status === "error" && (
            <p className="text-center text-red-500 font-medium text-sm">
            Gagal mengirim, coba lagi atau email langsung
            </p>
        )}
        </form>

        <div className="mt-10 flex justify-center gap-6 text-sm dark:text-white">
          <a
            href="https://github.com/jaluabror"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors font-medium"
        >
            <div className="flex justify-center items-center gap-8">
            <FaGithub size={24} />
            </div>
            
            GitHub
        </a>
        <a
            href="https://www.linkedin.com/in/jalu-abror-142707350"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors font-medium"
        >
            <div className="flex justify-center items-center gap-8">
            <FaLinkedin size={24} />
            </div>
            LinkedIn
        </a>
        <a
            href="mailto:jaluabrorr@gmail.com"
            className="hover:text-blue-600 transition-colors font-medium"
        >
            <div className="flex justify-center items-center gap-8">
            <Mail size={24} />
            </div>
            Email
        </a>
        </div>
    </div>
    </section>
);
}