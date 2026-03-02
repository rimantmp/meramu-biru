import { createServerSupabaseClient } from "@/lib/supabase-server";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = Promise<{ id: string }>;

export const dynamic = "force-dynamic";

export default async function PoemDetailPage({ params }: { params: Params }) {
    const { id } = await params;
    const supabase = await createServerSupabaseClient();

    const { data: poem, error } = await supabase
        .from("poems")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !poem) {
        notFound();
    }

    return (
        <div className="relative w-full min-h-screen flex flex-col items-center pt-10 md:pt-20 pb-64 px-6 md:px-0">
            {/* Fixed Navigation (Top Left) - Overriding Navbar on this page conceptually, but we keep the main minimal layout */}
            <Link
                href="/"
                className="fixed top-8 left-8 z-40 mix-blend-difference text-ink group flex items-center gap-3 font-mono text-xs tracking-wider hover:text-accent transition-colors duration-300"
            >
                <span className="transition-transform group-hover:-translate-x-1">←</span>
                <span>KEMBALI [ ESC ]</span>
            </Link>

            {/* Poem Header */}
            <header className="w-full max-w-4xl text-center mb-32 mt-10">
                <span className="block font-mono text-xs text-stone tracking-[0.2em] mb-6 uppercase">
                    Fragment — {new Date(poem.created_at).toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" })}
                </span>
                <h1 className="font-display text-5xl md:text-7xl lg:text-[5rem] leading-[0.9] text-ink mb-8 tracking-tight uppercase">
                    {poem.title}
                </h1>
                <div className="flex items-center justify-center gap-4 text-sm font-mono text-ink/60 uppercase tracking-widest">
                    <span>Oleh {poem.author}</span>
                    <span className="w-1 h-1 bg-accent rounded-full"></span>
                    <span>Meramu Biru</span>
                </div>
            </header>

            {/* The Poem Body Layout: Offset from center axis (-40px on desktop) for tension */}
            <article className="relative max-w-[640px] w-full md:-ml-20 space-y-12 text-ink">
                <div className="text-2xl md:text-[28px] leading-[1.6] font-serif font-normal whitespace-pre-wrap selection:bg-accent selection:text-paper">
                    {poem.content}
                </div>
            </article>

            {/* Footer / End Mark */}
            <div className="mt-40">
                <div className="flex flex-col items-center gap-4">
                    <span className="w-1 h-1 bg-accent rounded-full"></span>
                    <span className="font-mono text-[10px] tracking-widest text-stone uppercase">Akhir Transmisi</span>
                </div>
            </div>
        </div>
    );
}
