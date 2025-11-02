import {createClient} from "@supabase/supabase-js";
import {auth} from "@clerk/nextjs/server";

export const createSupabaseClient = () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
        throw new Error("Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
    }

    return createClient(url, anonKey, {
        async accessToken(): Promise<string | null> {
            try {
                const a = await auth();
                let token: string | null = null;
                if (a && typeof a.getToken === 'function') {
                    token = await a.getToken();
                }
                return token ?? null;
            } catch {
                // If Clerk auth is unavailable, proceed without an access token (anon role)
                return null;
            }
        }
    });
}