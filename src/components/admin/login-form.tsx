"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Eye, EyeOff, LoaderCircle, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm({ totpEnabled }: { totpEnabled: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const nextPath = params.get("next");
  const destination = nextPath?.startsWith("/admin") && nextPath !== "/admin/login" ? nextPath : "/admin";
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [totp, setTotp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password, ...(totpEnabled ? { totp } : {}) }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to sign in.");
      toast.success("You’re signed in.");
      router.replace(destination);
      router.refresh();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Unable to sign in.";
      setError(message);
      toast.error("Sign-in failed", { description: message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-ink">Owner phone number</span>
        <Input
          id="owner-login"
          name="login"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Enter your phone number"
          required
          value={login}
          onChange={(event) => setLogin(event.target.value)}
          className="h-12 rounded-xl border-ink/10 bg-white px-4"
        />
      </label>
      <div className="space-y-2">
        <label htmlFor="owner-password" className="block text-sm font-semibold text-ink">Password</label>
        <span className="relative block">
          <Input
            id="owner-password"
            name="password"
            type={passwordVisible ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-12 rounded-xl border-ink/10 bg-white px-4 pr-14"
          />
          <button
            type="button"
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            aria-pressed={passwordVisible}
            onClick={() => setPasswordVisible((visible) => !visible)}
            className="absolute inset-y-0 right-1 grid min-h-11 min-w-11 place-items-center rounded-lg text-slate-600 transition-colors hover:bg-mist hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
          >
            {passwordVisible ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
          </button>
        </span>
      </div>
      {totpEnabled && (
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-ink">Authenticator code</span>
          <Input
            id="owner-totp"
            name="totp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            value={totp}
            onChange={(event) => setTotp(event.target.value.replace(/\D/g, "").slice(0, 6))}
            className="h-12 rounded-xl border-ink/10 bg-white px-4 tracking-[0.3em]"
          />
        </label>
      )}
      {error && <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-800" role="alert">{error}</p>}
      <Button type="submit" disabled={loading} className="h-12 w-full rounded-full text-sm font-semibold shadow-md shadow-emerald/15">
        {loading ? <LoaderCircle size={16} className="animate-spin" /> : <><LockKeyhole size={15} /> Sign in <ArrowUpRight size={15} /></>}
      </Button>
    </form>
  );
}
