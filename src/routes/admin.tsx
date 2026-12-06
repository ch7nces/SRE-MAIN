import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import {
  supabase,
} from "@/integrations/supabase/client";
import {
  LayoutDashboard,
  FolderKanban,
  Star,
  Package,
  Images,
  Tags,
  FileText,
  MessageSquare,
  LogOut,
  ShieldCheck,
  LockKeyhole,
  Loader2,
  AlertCircle,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

type AccessState = "checking" | "signed-out" | "admin" | "denied";

async function verifyAdmin() {
  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError || !userData.user) {
    return {
      ok: false,
      message: "Session verify nahi ho paya. Dobara login karo.",
      email: "",
    };
  }

  const { data, error } = await (supabase as any)
    .from("user_roles")
    .select("role")
    .eq("user_id", userData.user.id)
    .maybeSingle();

  if (error) {
    return {
      ok: false,
      message: "Admin permission verify nahi ho payi.",
      email: "",
    };
  }

  if (data?.role !== "admin") {
    await supabase.auth.signOut();

    return {
      ok: false,
      message: "Is account ko admin access nahi mila hai.",
      email: "",
    };
  }

  return {
    ok: true,
    message: "",
    email: userData.user.email ?? "",
  };
}

function AdminPage() {
  const [access, setAccess] = useState<AccessState>("checking");
  const [email, setEmail] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      const { data } = await supabase.auth.getSession();

      if (!active) return;

      if (!data.session) {
        setAccess("signed-out");
        return;
      }

      const result = await verifyAdmin();

      if (!active) return;

      if (result.ok) {
        setEmail(result.email);
        setAccess("admin");
      } else {
        setError(result.message);
        setAccess("denied");
      }
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" && active) {
        setAccess("signed-out");
        setEmail("");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);

    const { error: loginError } =
      await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password,
      });

    if (loginError) {
      setError("Email ya password incorrect hai.");
      setBusy(false);
      return;
    }

    const result = await verifyAdmin();

    if (!result.ok) {
      setError(result.message);
      setAccess("denied");
      setBusy(false);
      return;
    }

    setEmail(result.email);
    setPassword("");
    setAccess("admin");
    setBusy(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setEmail("");
    setPassword("");
    setAccess("signed-out");
  }

  if (access === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-7 animate-spin text-primary" />
      </div>
    );
  }

  if (access === "signed-out" || access === "denied") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ShieldCheck className="size-7" />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              SHRII RAM ENTERPRISESZ
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
              Admin Portal
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to manage your website.
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Email address
              </label>

              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@example.com"
                className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Password
              </label>

              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <LockKeyhole className="size-4" />
                  Sign in securely
                </>
              )}
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Authorized administrators only.
            </p>
          </form>
        </div>
      </div>
    );
  }

  const modules = [
    {
      title: "Projects",
      description: "Manage project portfolio and verification.",
      icon: FolderKanban,
    },
    {
      title: "Reviews",
      description: "Manage customer reviews and verification.",
      icon: Star,
    },
    {
      title: "Products",
      description: "Manage products and descriptions.",
      icon: Package,
    },
    {
      title: "Categories",
      description: "Organize product categories.",
      icon: Tags,
    },
    {
      title: "Gallery",
      description: "Manage website images.",
      icon: Images,
    },
    {
      title: "FAQs & Content",
      description: "Manage FAQs and website text.",
      icon: FileText,
    },
    {
      title: "Enquiries",
      description: "View customer enquiry submissions.",
      icon: MessageSquare,
    },
  ];

  const isCategoriesPage =
  typeof window !== "undefined" &&
  window.location.pathname === "/admin/categories";

if (isCategoriesPage) {
  return <Outlet />;
}

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <LayoutDashboard className="size-5" />
            </div>

            <div>
              <p className="font-bold text-foreground">
                SHRII RAM
              </p>
              <p className="text-xs text-muted-foreground">
                Administration
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
          >
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-10">
          <p className="text-sm font-medium text-primary">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Signed in as {email}
          </p>
        </div>

        <div className="mb-8 flex items-start gap-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-green-600" />
          <div>
            <p className="font-semibold text-foreground">
              Admin access verified
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your account has the required admin role.
            </p>
          </div>
        </div>

        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Website management
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>

                <h3 className="font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <p className="mt-4 text-xs font-medium text-muted-foreground">
                  Management module — next implementation stage
                </p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}