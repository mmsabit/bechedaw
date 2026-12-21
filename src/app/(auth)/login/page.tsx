"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-light-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 -top-32 h-80 w-80 rounded-full bg-light-primary-container opacity-90 blur-3xl sm:h-105 sm:w-105" />
        <div className="absolute -right-28 top-1/3 h-72 w-72 rounded-full bg-accent-container opacity-80 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-light-secondary-container opacity-80 blur-3xl sm:h-96 sm:w-96" />
      </div>

      <header className="relative z-10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Bechedaw home"
            className="inline-flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Image
              src="/images/image_1.png"
              alt="Bechedaw.com — Community Marketplace"
              width={1536}
              height={1024}
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface/80 px-3.5 py-2 font-label text-label-md text-light-on-surface-variant backdrop-blur transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span
              className="material-symbols-outlined text-[16px]"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-start justify-center px-4 py-6 sm:items-center sm:px-6 sm:py-10">
        <div className="w-full max-w-115">
          <section
            aria-labelledby="login-heading"
            className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-[0_24px_60px_-28px_rgba(6,78,59,0.35)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-light-primary via-emerald-400 to-accent"
            />

            <div className="mb-7 flex flex-col items-center gap-2.5 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-3 py-1 font-label text-label-md text-light-on-primary-container">
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  lock
                </span>
                <span>Secure Sign In</span>
              </span>
              <h1
                id="login-heading"
                className="font-headline text-headline-lg-mobile text-light-on-surface text-balance"
              >
                Welcome back
              </h1>
              <p className="max-w-xs font-body text-body-md text-light-on-surface-variant text-pretty">
                Sign in to manage your listings, saved items, and
                conversations.
              </p>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-email"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Email address
                </label>
                <div className="relative">
                  <span
                    className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-light-outline"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    required
                    className="h-12 w-full rounded border border-light-outline-variant bg-light-background pl-11 pr-3.5 font-body text-body-lg text-light-on-surface placeholder:text-light-outline outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-password"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Password
                </label>
                <div className="relative">
                  <span
                    className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-light-outline"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="h-12 w-full rounded border border-light-outline-variant bg-light-background pl-11 pr-12 font-body text-body-lg text-light-on-surface placeholder:text-light-outline outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary/20"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    aria-controls="login-password"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm text-light-outline transition-colors duration-state-change hover:bg-light-surface-container-low hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      aria-hidden="true"
                    >
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="-mt-1 flex items-center justify-between gap-3">
                <label
                  htmlFor="login-remember"
                  className="inline-flex cursor-pointer select-none items-center gap-2 font-body text-body-md text-light-on-surface-variant"
                >
                  <input
                    id="login-remember"
                    name="remember"
                    type="checkbox"
                    className="h-4 w-4 accent-light-primary"
                  />
                  <span>Remember me</span>
                </label>
                <Link
                  href="#forgot-password"
                  className="shrink-0 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded bg-light-primary px-5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/50"
              >
                <span>Sign In</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="h-px flex-1 bg-light-outline-variant"
                    aria-hidden="true"
                  />
                  <span className="font-body text-label-md text-light-outline">
                    or continue with
                  </span>
                  <span
                    className="h-px flex-1 bg-light-outline-variant"
                    aria-hidden="true"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-label="Continue with Google"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <path
                        fill="#4285F4"
                        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.28v3.09A12 12 0 0 0 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.13-1.56.38-2.29V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.09z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.09C6.23 6.86 8.88 4.75 12 4.75z"
                      />
                    </svg>
                    <span>Google</span>
                  </button>

                  <button
                    type="button"
                    aria-label="Continue with Facebook"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <path
                        fill="#1877F2"
                        d="M24 12.073C24 5.446 18.627.073 12 .073S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                      />
                    </svg>
                    <span>Facebook</span>
                  </button>
                </div>
              </div>

              <p className="text-center font-body text-body-md text-light-on-surface-variant">
                New to Bechedaw?{" "}
                <Link
                  href="/signup"
                  className="font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </section>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-center font-body text-[12px] leading-4.5 text-light-on-surface-variant">
            <span
              className="material-symbols-outlined text-[16px] text-light-primary"
              aria-hidden="true"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
            <span>Trusted by 12,400+ neighbours across Bangladesh</span>
          </p>
        </div>
      </main>

      <footer className="relative z-10 px-4 pb-6 text-center font-body text-label-md text-light-outline">
        © 2026 Bechedaw.com · Built for trusted local buying &amp; selling.
      </footer>
    </div>
  );
}
