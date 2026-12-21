"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  MdArrowBack,
  MdArrowForward,
  MdLock,
  MdMail,
  MdVerifiedUser,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";
import { Bounce, toast } from "react-toastify";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      toast.error("Please enter your email and password.", {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      return;
    }

    const { data, error } = await authClient.signIn.email({
      email: email.trim(),
      password,
      callbackURL: "/dashboard",
      rememberMe: formData.get("rememberMe") === "on",
    });

    if (data) {
      toast.success("Sign in successful", {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }

    if (error) {
      toast.error(error.message, {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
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
            <MdArrowBack className="text-[16px]" aria-hidden="true" />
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
                <MdLock className="text-[16px]" aria-hidden="true" />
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
                  <MdMail
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-light-outline"
                    aria-hidden="true"
                  />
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
                  <MdLock
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-light-outline"
                    aria-hidden="true"
                  />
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
                    {showPassword ? (
                      <MdVisibilityOff
                        className="text-[20px]"
                        aria-hidden="true"
                      />
                    ) : (
                      <MdVisibility
                        className="text-[20px]"
                        aria-hidden="true"
                      />
                    )}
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
                    name="rememberMe"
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
                <MdArrowForward
                  className="text-[18px] transition-transform duration-state-change group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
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
                    <FcGoogle className="shrink-0 text-[18px]" aria-hidden="true" />
                    <span>Google</span>
                  </button>

                  <button
                    type="button"
                    aria-label="Continue with Facebook"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                  >
                    <FaFacebook
                      className="shrink-0 text-[18px] text-[#1877F2]"
                      aria-hidden="true"
                    />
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
            <MdVerifiedUser
              className="text-[16px] text-light-primary"
              aria-hidden="true"
            />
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
