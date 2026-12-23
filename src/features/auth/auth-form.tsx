"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AuthForm({ mode, nextPath }: { mode: "login" | "register"; nextPath: string }) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (isRegister && password !== confirmPassword) {
      setError("Konfirmasi password belum sama.");
      return;
    }
    setIsSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const result = isRegister
        ? await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              data: { full_name: name.trim(), phone: phone.trim() },
              emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
            },
          })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password });

      if (result.error) {
        setError(isRegister ? "Pendaftaran belum berhasil. Periksa email dan password, lalu coba lagi." : "Email atau password tidak cocok.");
      } else if (isRegister && !result.data.session) {
        setMessage("Akun berhasil didaftarkan. Periksa inbox email untuk konfirmasi sebelum login.");
      } else {
        router.replace(nextPath);
        router.refresh();
      }
    } catch {
      setError("Layanan autentikasi belum dapat dihubungi. Coba lagi sebentar.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-4">
      {isRegister && <>
        <div>
          <label htmlFor="auth-name" className="mb-2 block text-sm font-semibold">Nama lengkap</label>
          <input id="auth-name" name="name" autoComplete="name" required minLength={2} maxLength={120} value={name} onChange={(event) => setName(event.target.value)} className="min-h-12 w-full rounded-xl border border-border px-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
        </div>
        <div>
          <label htmlFor="auth-phone" className="mb-2 block text-sm font-semibold">Nomor HP</label>
          <input id="auth-phone" name="phone" type="tel" autoComplete="tel" required minLength={5} maxLength={40} value={phone} onChange={(event) => setPhone(event.target.value)} className="min-h-12 w-full rounded-xl border border-border px-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
        </div>
      </>}
      <div>
        <label htmlFor="auth-email" className="mb-2 block text-sm font-semibold">Email</label>
        <input id="auth-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-12 w-full rounded-xl border border-border px-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
      </div>
      <div>
        <label htmlFor="auth-password" className="mb-2 block text-sm font-semibold">Password</label>
        <input id="auth-password" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className="min-h-12 w-full rounded-xl border border-border px-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
      </div>
      {isRegister && <div>
        <label htmlFor="auth-confirm-password" className="mb-2 block text-sm font-semibold">Konfirmasi password</label>
        <input id="auth-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="min-h-12 w-full rounded-xl border border-border px-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
      </div>}
      {error && <p role="alert" className="rounded-xl border border-danger/30 bg-white p-3 text-sm text-danger">{error}</p>}
      {message && <p role="status" className="rounded-xl border border-brand-600/30 bg-brand-100/50 p-3 text-sm text-ink-900">{message}</p>}
      <button type="submit" disabled={isSubmitting} className="min-h-12 w-full rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700 disabled:cursor-wait disabled:opacity-60">
        {isSubmitting ? "Memproses..." : isRegister ? "Daftar" : "Masuk"}
      </button>
      <p className="text-center text-sm text-ink-700">
        {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
        <Link className="font-semibold text-brand-700 underline underline-offset-4" href={isRegister ? `/login?next=${encodeURIComponent(nextPath)}` : `/register?next=${encodeURIComponent(nextPath)}`}>
          {isRegister ? "Masuk" : "Daftar"}
        </Link>
      </p>
    </form>
  );
}
