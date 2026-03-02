import { createServerSupabaseClient } from "@/lib/supabase-server";
import Link from "next/link";

type Poem = {
  id: string;
  title: string;
  author: string;
  content: string;
  created_at: string;
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();

  const { data: poems, error } = await supabase
    .from("poems")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <>
      {/* Archive Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-ink/10 pb-8">
        <h1 className="text-6xl md:text-8xl font-bold font-display uppercase tracking-tighter leading-[0.85] text-ink">
          Index <span className="align-top text-2xl md:text-4xl font-mono font-normal tracking-normal text-stone ml-2">[{poems?.length ? String(poems.length).padStart(3, '0') : '000'}]</span>
        </h1>
        {/* Filter Tags (Static for now, but part of the aesthetic) */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs tracking-widest uppercase">
          <span className="text-accent underline decoration-2 underline-offset-4">Semua Puisi</span>
          <span className="text-stone">Terbaru</span>
        </div>
      </div>

      {error && (
        <div className="border border-accent/30 bg-accent/5 text-accent p-4 rounded text-center font-mono text-xs uppercase tracking-widest">
          Gagal mengambil data arsip.
        </div>
      )}

      {!error && (!poems || poems.length === 0) && (
        <div className="text-stone text-center font-mono text-xs uppercase tracking-widest py-20 border-t border-ink/5">
          [ ARCHIVE_EMPTY ]
        </div>
      )}

      {poems && poems.length > 0 && (
        <>
          {/* Data Table Header */}
          <div className="hidden md:flex w-full text-xs font-mono text-stone uppercase tracking-widest pb-4 border-b border-stone/30">
            <div className="w-1/2">Fragmen</div>
            <div className="w-[30%]">Tanggal Publikasi</div>
            <div className="w-[20%] text-right">Aksi</div>
          </div>

          {/* Data Rows Container */}
          <div className="flex flex-col w-full">
            {poems.map((poem: Poem, index: number) => {
              // Creating a simulated ID (001, 002, etc.) for aesthetic
              const displayId = String(poems.length - index).padStart(3, '0');

              return (
                <Link
                  key={poem.id}
                  href={`/poems/${poem.id}`}
                  className="group relative flex flex-col md:flex-row w-full py-6 md:py-8 border-b border-stone/30 hover:bg-surface-hover transition-colors duration-0 cursor-pointer"
                >
                  {/* Mobile Label */}
                  <span className="md:hidden font-mono text-[10px] text-stone mb-1">{displayId}</span>

                  <div className="w-full md:w-1/2 pr-8">
                    <h2 className="text-2xl md:text-4xl font-display font-medium uppercase tracking-tight text-ink group-hover:indent-4 transition-all duration-300 ease-out">
                      {poem.title}
                    </h2>
                    <p className="mt-2 font-serif italic text-stone text-lg">
                      Oleh: {poem.author}
                    </p>
                  </div>

                  <div className="w-full md:w-[30%] flex items-center mt-2 md:mt-0">
                    <span className="font-mono text-sm text-stone group-hover:text-ink transition-colors">
                      {new Date(poem.created_at).toLocaleDateString("id-ID", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit"
                      }).replace(/\//g, '.')}
                    </span>
                  </div>

                  <div className="w-full md:w-[20%] flex md:justify-end items-center mt-4 md:mt-0">
                    <span className="inline-block px-3 py-1 border border-stone text-[10px] font-mono uppercase tracking-wider text-stone group-hover:border-accent group-hover:text-accent transition-colors">
                      Baca Fragment
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
