import { createServerSupabaseClient } from "./supabase-server";

export type Profile = {
    id: string;
    email: string;
    role: string;
};

// Get the current authenticated session
export async function getSession() {
    const supabase = await createServerSupabaseClient();
    const {
        data: { session },
    } = await supabase.auth.getSession();
    return session;
}

// Get the current user from auth (more reliable than getSession for server)
export async function getUser() {
    const supabase = await createServerSupabaseClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    return user;
}

// Get the profile (with role) for the currently logged-in user
export async function getProfile(): Promise<Profile | null> {
    const user = await getUser();
    if (!user) return null;

    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    return data as Profile | null;
}

// Check if the current user is an admin
export async function isAdmin(): Promise<boolean> {
    const profile = await getProfile();
    return profile?.role === "admin";
}
