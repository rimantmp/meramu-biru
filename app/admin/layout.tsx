import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createServerSupabaseClient();

    async function handleLogout() {
        "use server";
        const supabase = await createServerSupabaseClient();
        await supabase.auth.signOut();
        redirect("/login");
    }

    const {
        data: { user },
    } = await supabase.auth.getUser();

    return (
        <div>
            {/* Admin Header */}
            <div className="border border-stone/20 bg-background-light text-ink -mx-4 -mt-8 px-6 py-4 mb-12">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <span className="font-mono tracking-widest text-[10px] uppercase text-stone">Ruang Kelola</span>
                        <div className="w-[1px] h-4 bg-stone/20"></div>
                        <Link
                            href="/admin"
                            className="text-ink hover:text-accent text-[10px] font-mono uppercase tracking-widest transition-colors duration-300"
                        >
                            Daftar Puisi
                        </Link>
                        <Link
                            href="/admin/create"
                            className="text-ink hover:text-accent text-[10px] font-mono uppercase tracking-widest transition-colors duration-300"
                        >
                            + Tulis Baru
                        </Link>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest">
                        <span className="text-stone">{user?.email}</span>
                        <div className="w-[1px] h-4 bg-stone/20"></div>
                        <form action={handleLogout}>
                            <button
                                type="submit"
                                className="text-stone hover:text-accent transition-colors duration-300 cursor-pointer"
                            >
                                Keluar
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {children}
        </div>
    );
}
