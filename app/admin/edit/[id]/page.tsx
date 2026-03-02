"use client";

import { createClient } from "@/lib/supabase";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

export default function EditPoemPage() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [content, setContent] = useState("");
    const [createdAt, setCreatedAt] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const router = useRouter();
    const params = useParams();
    const poemId = params.id as string;
    const supabaseRef = useRef<SupabaseClient | null>(null);

    function getSupabase() {
        if (!supabaseRef.current) {
            supabaseRef.current = createClient();
        }
        return supabaseRef.current;
    }

    useEffect(() => {
        async function fetchPoem() {
            const supabase = getSupabase();
            const { data, error } = await supabase
                .from("poems")
                .select("*")
                .eq("id", poemId)
                .single();

            if (error || !data) {
                setError("Puisi tidak ditemukan.");
                setFetching(false);
                return;
            }

            setTitle(data.title);
            setAuthor(data.author);
            setContent(data.content);
            // Format date for input[type="date"] (YYYY-MM-DD)
            if (data.created_at) {
                const d = new Date(data.created_at);
                setCreatedAt(d.toISOString().split("T")[0]);
            }
            setFetching(false);
        }

        fetchPoem();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [poemId]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const supabase = getSupabase();
        const updateData: Record<string, string> = { title, author, content };
        if (createdAt) {
            updateData.created_at = new Date(createdAt).toISOString();
        }

        const { error } = await supabase
            .from("poems")
            .update(updateData)
            .eq("id", poemId);

        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }

        router.push("/admin");
        router.refresh();
    }

    if (fetching) {
        return (
            <div className="text-gray-500 text-center py-12">Memuat data puisi...</div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-display text-ink uppercase tracking-tight mb-8">Ubah Puisi</h1>

            <form
                onSubmit={handleSubmit}
                className="space-y-8 bg-transparent p-0"
            >
                {error && (
                    <div className="border border-accent/30 bg-accent/5 text-accent p-4 text-center font-mono text-xs uppercase tracking-widest">
                        {error}
                    </div>
                )}

                <div>
                    <label
                        htmlFor="title"
                        className="block text-[10px] uppercase tracking-widest font-mono text-ink mb-2"
                    >
                        Judul
                    </label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-stone/20 px-0 py-3 text-ink font-display font-medium text-2xl focus:outline-none focus:border-ink transition-colors duration-300 placeholder:text-stone/50 focus:ring-0"
                    />
                </div>

                <div>
                    <label
                        htmlFor="author"
                        className="block text-[10px] uppercase tracking-widest font-mono text-ink mb-2"
                    >
                        Penulis
                    </label>
                    <input
                        id="author"
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-stone/20 px-0 py-3 text-ink font-serif text-lg italic focus:outline-none focus:border-ink transition-colors duration-300 placeholder:text-stone/50 focus:ring-0"
                    />
                </div>

                <div>
                    <label
                        htmlFor="createdAt"
                        className="block text-[10px] uppercase tracking-widest font-mono text-ink mb-2"
                    >
                        Tanggal Publikasi
                    </label>
                    <input
                        id="createdAt"
                        type="date"
                        value={createdAt}
                        onChange={(e) => setCreatedAt(e.target.value)}
                        className="w-full bg-transparent border-b border-stone/20 px-0 py-3 text-ink font-mono text-sm focus:outline-none focus:border-ink transition-colors duration-300 focus:ring-0"
                    />
                </div>

                <div>
                    <label
                        htmlFor="content"
                        className="block text-[10px] uppercase tracking-widest font-mono text-ink mb-2 mt-8"
                    >
                        Bait Puisi
                    </label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                        rows={15}
                        className="w-full bg-transparent border border-stone/20 rounded-sm p-6 text-ink font-serif text-lg leading-loose resize-none focus:outline-none focus:border-ink transition-colors duration-300 placeholder:text-stone/50 focus:ring-0"
                    />
                </div>

                <div className="flex gap-6 pt-4 items-center">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-ink border border-ink text-paper py-3 px-8 text-[10px] uppercase tracking-widest font-mono hover:bg-accent hover:border-accent transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Menyimpan..." : "Simpan Perubahan"}
                    </button>
                    <button
                        type="button"
                        onClick={() => router.push("/admin")}
                        className="text-stone hover:text-ink text-[10px] uppercase tracking-widest font-mono transition-colors duration-300"
                    >
                        Batal
                    </button>
                </div>
            </form>
        </div>
    );
}
