"use client";

import { useState, useEffect } from "react";

export default function Footer() {
const [year, setYear] = useState<number | null>(null);

useEffect(() => {
    setYear(new Date().getFullYear());
}, []);

return (
    <footer className="border-t border-slate-100 dark:border-slate-800 py-8 bg-white dark:bg-slate-900">
    <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400 dark:text-slate-500">
        <p>© {year} Jalu Muhammad Abror. All rights reserved.</p>
        {/* <p>
        Built with{" "}
        <span className="text-slate-600 dark:text-slate-400 font-medium">Next.js</span> &{" "}
        <span className="text-slate-600 dark:text-slate-400 font-medium">Tailwind CSS</span>
        </p> */}
    </div>
    </footer>
);
}