import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";



export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Account — EASTERN" }] }),
  component: Login,
});

function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [step, setStep] = useState<"form" | "code">("form");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const sendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: mode === "register",
        data: mode === "register" ? { full_name: name } : undefined,
      },
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("We sent a 6-digit code to your email.");
    setStep("code");
  };

  const verify = async () => {
    if (code.length !== 6) return;
    setBusy(true);
    const { error } = await supabase.auth.verifyOtp({ email, token: code, type: "email" });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Welcome.");
    navigate({ to: "/account" });
  };

  return (
    <Layout>
      <section className="grid min-h-screen pt-24 lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <img src={IMG.interior1} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute inset-x-12 bottom-12">
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Atelier</p>
            <h2 className="mt-4 font-display text-5xl">A house composed in patience.</h2>
          </div>
        </div>
        <div className="flex items-center justify-center p-8 md:p-16">
          <div className="w-full max-w-md">
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">
              {step === "code" ? "Verify" : mode === "login" ? "Welcome back" : "Begin"}
            </p>
            <h1 className="mt-4 font-display text-5xl">
              {step === "code" ? "Enter code." : mode === "login" ? "Sign in." : "Create account."}
            </h1>
            <AnimatePresence mode="wait">
              {step === "form" ? (
                <motion.form
                  key={mode}
                  onSubmit={sendCode}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-10 space-y-6"
                >
                  {mode === "register" && (
                    <Field label="Full name" type="text" value={name} onChange={setName} />
                  )}
                  <Field label="Email" type="email" value={email} onChange={setEmail} required />
                  <button
                    disabled={busy}
                    type="submit"
                    className="w-full rounded-full bg-accent py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background disabled:opacity-50"
                  >
                    {busy ? "Sending…" : `Send code · ${mode === "login" ? "Sign in" : "Create account"}`}
                  </button>
                  <p className="text-xs text-muted-foreground">
                    A 6-digit verification code will be sent to your email address.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="code"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-10 space-y-6"
                >
                  <p className="text-sm text-muted-foreground">
                    Code sent to <span className="text-foreground">{email}</span>
                  </p>
                  <InputOTP maxLength={6} value={code} onChange={setCode}>
                    <InputOTPGroup>
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <InputOTPSlot key={i} index={i} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                  <button
                    onClick={verify}
                    disabled={busy || code.length !== 6}
                    className="w-full rounded-full bg-accent py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background disabled:opacity-50"
                  >
                    {busy ? "Verifying…" : "Verify & continue"}
                  </button>
                  <button
                    onClick={() => {
                      setStep("form");
                      setCode("");
                    }}
                    className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-accent"
                  >
                    ← Use a different email
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            {step === "form" && (
              <p className="mt-8 text-sm text-muted-foreground">
                {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                <button
                  onClick={() => setMode(mode === "login" ? "register" : "login")}
                  className="text-accent hover:underline"
                >
                  {mode === "login" ? "Create one" : "Sign in"}
                </button>
              </p>
            )}
            <Link to="/" className="mt-12 inline-block text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground">
              ← Back home
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Field({
  label, type, value, onChange, required,
}: { label: string; type: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</label>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border-b border-border bg-transparent py-3 outline-none transition focus:border-accent"
      />
    </div>
  );
}
