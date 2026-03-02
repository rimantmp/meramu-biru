import { createServerSupabaseClient } from "@/lib/supabase-server";
import Link from "next/link";
import DeleteButton from "./delete-button";

type Poem = {
    id: string;
    title: string;
    author: string;
    created_at: string;
};

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
    const supabase = await createServerSupabaseClient();

    const { data: poems, error } = await supabase
        .from("poems")
        .select("id, title, author, created_at")
        .order("created_at", { ascending: false });

    return (
        <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-ink/10 pb-8">
                <h1 className="text-5xl md:text-6xl font-bold font-display uppercase tracking-tighter leading-[0.85] text-ink">
                    Keseluruhan Puisi
                </h1>
                <Link
                    href="/admin/create"
                    className="border border-ink/20 text-ink px-6 py-2 text-[10px] uppercase tracking-widest font-mono hover:bg-surface-hover hover:border-ink transition-colors duration-300"
                >
                    + Tulis Baru
                </Link>
            </div>

            {error && (
                <div className="border border-accent/30 bg-accent/5 text-accent p-4 text-center font-mono text-xs uppercase tracking-widest mb-6">
                    Gagal memuat arsip: {error.message}
                </div>
            )}

            {!error && (!poems || poems.length === 0) ? (
                <div className="border border-stone/20 text-stone p-12 text-center font-mono text-xs uppercase tracking-widest">
                    [ ARCHIVE_EMPTY ]
                </div>
            ) : (
                <div className="border border-stone/20 overflow-hidden">
                    <table className="w-full text-sm font-sans tracking-wide line-height-[1.5]">
                        <thead className="bg-surface-hover/50 border-b border-stone/20">
                            <tr>
                                <th className="text-left px-6 py-4 font-normal text-stone text-[10px] uppercase tracking-widest font-mono">
                                    Judul
                                </th>
                                <th className="text-left px-6 py-4 font-normal text-stone text-[10px] uppercase tracking-widest font-mono">
                                    Penulis
                                </th>
                                <th className="text-left px-6 py-4 font-normal text-stone text-[10px] uppercase tracking-widest font-mono">
                                    Tanggal
                                </th>
                                <th className="text-right px-6 py-4 font-normal text-stone text-[10px] uppercase tracking-widest font-mono">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone/20 flex-col w-full text-ink">
                            {poems?.map((poem: Poem) => (
                                <tr key={poem.id} className="hover:bg-surface-hover transition-colors duration-300">
                                    <td className="px-6 py-4 font-display font-medium text-lg uppercase tracking-tight text-ink">
                                        {poem.title}
                                    </td>
                                    <td className="px-6 py-4 text-ink font-serif italic text-base">{poem.author}</td>
                                    <td className="px-6 py-4 text-stone font-mono text-xs">
                                        {new Date(poem.created_at).toLocaleDateString("id-ID", {
                                            day: "2-digit", month: "2-digit", year: "numeric"
                                        }).replace(/\//g, '.')}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-6 items-center">
                                            <Link
                                                href={`/admin/edit/${poem.id}`}
                                                className="text-stone hover:text-ink text-[10px] font-mono uppercase tracking-widest transition-colors duration-300"
                                            >
                                                Ubah
                                            </Link>
                                            <DeleteButton poemId={poem.id} poemTitle={poem.title} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
