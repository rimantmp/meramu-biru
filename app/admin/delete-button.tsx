"use client";

import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

export default function DeleteButton({
    poemId,
    poemTitle,
}: {
    poemId: string;
    poemTitle: string;
}) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabaseRef = useRef<SupabaseClient | null>(null);

    function getSupabase() {
        if (!supabaseRef.current) {
            supabaseRef.current = createClient();
        }
        return supabaseRef.current;
    }

    async function handleDelete() {
        if (!confirm(`Hapus puisi "${poemTitle}"?`)) return;

        setLoading(true);
        const supabase = getSupabase();
        const { error } = await supabase.from("poems").delete().eq("id", poemId);

        if (error) {
            alert("Gagal menghapus: " + error.message);
            setLoading(false);
            return;
        }

        router.refresh();
    }

    return (
        <button
            onClick={handleDelete}
            disabled={loading}
            className="text-stone hover:text-accent text-[10px] font-mono uppercase tracking-widest transition-colors duration-300 disabled:opacity-50 cursor-pointer"
        >
            {loading ? "..." : "Hapus"}
        </button>
    );
}
