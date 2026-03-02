"use client";

import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabaseRef = useRef<SupabaseClient | null>(null);

    function getSupabase() {
        if (!supabaseRef.current) {
            supabaseRef.current = createClient();
        }
        return supabaseRef.current;
    }

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const supabase = getSupabase();
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }

        router.push("/admin");
        router.refresh();
    }

    return (
        <div className="max-w-md mx-auto pt-20 px-6">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-display text-ink uppercase tracking-tight mb-4">Ruang Kelam</h1>
                <p className="font-serif italic text-stone text-sm">
                    Hanya untuk mereka yang memegang kunci arsip.
                </p>
            </div>

            <form
                onSubmit={handleLogin}
                className="space-y-8 bg-transparent p-8 border border-stone/30"
            >
                {error && (
                    <div className="border border-accent/30 bg-accent/5 text-accent p-4 text-center font-mono text-xs uppercase tracking-widest">
                        {error}
                    </div>
                )}

                <div>
                    <label
                        htmlFor="email"
                        className="block text-[10px] uppercase tracking-widest font-mono text-ink mb-2"
                    >
                        Surel
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-stone/20 px-0 py-3 text-ink font-sans focus:outline-none focus:border-ink transition-colors duration-300 placeholder:text-stone/50 focus:ring-0"
                        placeholder="nama@email.com"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-[10px] uppercase tracking-widest font-mono text-ink mb-2">
                        Kata Sandi
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-stone/20 px-0 py-3 text-ink font-serif focus:outline-none focus:border-ink transition-colors duration-300 placeholder:text-stone/50 focus:ring-0"
                        placeholder="••••••••"
                    />
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-ink text-paper py-4 text-[10px] uppercase tracking-widest font-mono hover:bg-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Mengetuk Pintu..." : "Masuk"}
                    </button>
                </div>
            </form>
        </div>
    );
}
