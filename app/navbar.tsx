"use client";

import Link from "next/link";
import { createClient } from "@/lib/supabase";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import type { SupabaseClient, User } from "@supabase/supabase-js";

type Profile = {
    role: string;
};

export default function Navbar() {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const supabaseRef = useRef<SupabaseClient | null>(null);

    function getSupabase() {
        if (!supabaseRef.current) {
            supabaseRef.current = createClient();
        }
        return supabaseRef.current;
    }

    useEffect(() => {
        async function checkAuth() {
            const supabase = getSupabase();
            const {
                data: { user },
            } = await supabase.auth.getUser();

            setUser(user);

            if (user) {
                const { data } = await supabase
                    .from("profiles")
                    .select("role")
                    .eq("id", user.id)
                    .single();
                setProfile(data);
            }

            setLoading(false);
        }

        checkAuth();

        // Listen for auth changes (login/logout)
        const supabase = getSupabase();
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            if (!session?.user) {
                setProfile(null);
            } else {
                // Re-fetch profile on auth change
                supabase
                    .from("profiles")
                    .select("role")
                    .eq("id", session.user.id)
                    .single()
                    .then(({ data }) => setProfile(data));
            }
        });

        return () => subscription.unsubscribe();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function handleLogout() {
        const supabase = getSupabase();
        await supabase.auth.signOut();
        router.push("/");
        router.refresh();
    }

    return (
        <header className="fixed top-0 left-0 w-full z-40 px-6 py-6 flex justify-between items-start pointer-events-none">
            <div className="pointer-events-auto">
                <Link
                    href="/"
                    className="text-xs font-mono tracking-widest uppercase hover:text-accent transition-colors duration-300"
                >
                    Meramu Biru
                </Link>
            </div>

            <nav className="pointer-events-auto flex items-center gap-6 text-[10px] md:text-xs font-mono tracking-widest uppercase text-stone">
                {!loading && user && profile?.role === "admin" && (
                    <Link
                        href="/admin"
                        className="hover:text-primary transition-colors duration-300"
                    >
                        Ruang Kelola
                    </Link>
                )}

                {/* {!loading && !user && (
                    <Link
                        href="/login"
                        className="hover:text-primary transition-colors duration-300"
                    >
                        Masuk [Admin]
                    </Link>
                )} */}

                {!loading && user && (
                    <button
                        onClick={handleLogout}
                        className="hover:text-primary transition-colors duration-300 uppercase tracking-widest"
                    >
                        Keluar
                    </button>
                )}
            </nav>
        </header>
    );
}
