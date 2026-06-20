import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session, User } from "@supabase/supabase-js";

type Role = "admin" | "jobseeker" | null;

interface AuthCtx {
  session: Session | null;
  user: User | null;
  role: Role;
  loading: boolean;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx>({
  session: null,
  user: null,
  role: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<Role>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("my_job_campus_role") as Role) || null;
    }
    return null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s?.user) {
        setTimeout(() => {
          supabase
            .from("user_roles")
            .select("role")
            .eq("user_id", s.user.id)
            .then(({ data }) => {
              const roles = (data ?? []).map((r) => r.role);
              let computedRole: Role = null;
              if (s.user.email?.toLowerCase() === "infomyjobcampus@gmail.com") {
                computedRole = "admin";
              } else {
                computedRole = roles.includes("admin")
                  ? "admin"
                  : roles.includes("jobseeker")
                    ? "jobseeker"
                    : null;
              }
              setRole(computedRole);
              if (computedRole) {
                localStorage.setItem("my_job_campus_role", computedRole);
              } else {
                localStorage.removeItem("my_job_campus_role");
              }
            });
        }, 0);
      } else {
        setRole(null);
        localStorage.removeItem("my_job_campus_role");
      }
    });

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setSession(data.session);
      }
      setLoading(false);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <Ctx.Provider
      value={{
        session,
        user: session?.user ?? null,
        role,
        loading,
        signOut: async () => {
          await supabase.auth.signOut();
          setRole(null);
          setSession(null);
          localStorage.removeItem("my_job_campus_role");
        },
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);
