"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLabel, type Locale } from "@/lib/constants/labels";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

export function LoginForm({
  locale,
  redirectTo = "/dashboard",
  initialError = null,
}: {
  locale: Locale;
  redirectTo?: string;
  initialError?: string | null;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(initialError);
  const [message, setMessage] = useState<string | null>(null);
  const [oauthLoading, setOauthLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  function validate(): boolean {
    const trimmed = email.trim();
    if (!trimmed) {
      setError(getLabel("enterEmailFirst", locale));
      return false;
    }
    if (!EMAIL_RE.test(trimmed)) {
      setError(getLabel("invalidEmail", locale));
      return false;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(getLabel("passwordMinLength", locale));
      return false;
    }
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setIsSignUp(false);
    if (!validate()) return;
    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (!signInError) {
        router.push(redirectTo);
        router.refresh();
        return;
      }
      // If user doesn't exist, try sign up
      const isInvalidCredentials =
        signInError.message?.toLowerCase().includes("invalid login credentials") ||
        signInError.message?.toLowerCase().includes("invalid_credentials");
      if (isInvalidCredentials) {
        setIsSignUp(true);
        const { error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (!signUpError) {
          router.push(redirectTo);
          router.refresh();
          return;
        }
        if (signUpError.message?.toLowerCase().includes("already been registered") ||
            signUpError.message?.toLowerCase().includes("already exists")) {
          setError(getLabel("userAlreadyExists", locale));
          return;
        }
        setError(signUpError.message);
        return;
      }
      setError(signInError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    if (!email.trim()) {
      setError(getLabel("enterEmailFirst", locale));
      return;
    }
    setLoading(true);
    try {
      const { error: magicError } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: `${window.location.origin}${redirectTo}` },
      });
      if (magicError) {
        setError(magicError.message);
        return;
      }
      setMessage(getLabel("checkEmail", locale));
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn(e: React.MouseEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setOauthLoading(true);
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (oauthError) {
        setError(getLabel("googleSignInFailed", locale));
        setOauthLoading(false);
      }
    } catch {
      setError(getLabel("googleSignInFailed", locale));
      setOauthLoading(false);
    }
  }

  return (
    <Card className="card-gradient w-full max-w-md border-border/60 shadow-xl bg-card/95 backdrop-blur-sm transition-shadow duration-300 hover:shadow-2xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-semibold text-foreground">
          {getLabel("appName", locale)}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {getLabel("login", locale)}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={loading || oauthLoading}
            className="w-full bg-background border-border/60 rounded-xl shadow-sm hover:bg-muted hover:text-foreground transition-all duration-200 hover:scale-[1.01]"
          >
            <span className="mr-1 inline-flex items-center justify-center rounded-full bg-background/90">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
              >
                <path
                  fill="#EA4335"
                  d="M12 10.8v3.84h5.4C16.74 16.98 14.64 18.4 12 18.4c-3.54 0-6.4-2.86-6.4-6.4S8.46 5.6 12 5.6c1.7 0 3.24.64 4.42 1.82l2.7-2.7C17.6 3.02 14.96 2 12 2 6.48 2 2 6.48 2 12s4.48 10 10 10c5.2 0 9.6-3.8 9.6-10 0-.64-.06-1.12-.16-1.6H12z"
                />
              </svg>
            </span>
            {oauthLoading
              ? getLabel("redirectingToGoogle", locale)
              : getLabel("continueWithGoogle", locale)}
          </Button>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border/60" />
            <div className="h-px flex-1 bg-border/60" />
          </div>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{getLabel("email", locale)}</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading || oauthLoading}
              className="bg-background/80 transition-colors duration-200"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{getLabel("password", locale)}</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading || oauthLoading}
              className="bg-background/80 transition-colors duration-200"
              autoComplete="current-password"
            />
          </div>
          {error && (
            <p className="text-sm text-[#dc2626]" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="text-sm text-emerald-dark" role="status">
              {message}
            </p>
          )}
          <div className="flex flex-col gap-2">
            <Button
              type="submit"
              disabled={loading || oauthLoading}
              className="w-full transition-all duration-200 hover:scale-[1.02]"
            >
              {loading ? (isSignUp ? getLabel("creatingAccount", locale) : getLabel("signingIn", locale)) : getLabel("login", locale)}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={loading || oauthLoading}
              onClick={handleMagicLink}
              className="w-full transition-all duration-200"
            >
              {getLabel("magicLink", locale)}
            </Button>
          </div>
        </form>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          {getLabel("forgotPassword", locale)}
        </p>
      </CardContent>
    </Card>
  );
}
