"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  MdArrowBack,
  MdArrowForward,
  MdCloudUpload,
  MdDelete,
  MdLock,
  MdMail,
  MdPerson,
  MdPersonAdd,
  MdShoppingBag,
  MdStorefront,
  MdSync,
  MdVerifiedUser,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";
import { toast, Bounce } from "react-toastify";

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);

  const passwordsMismatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  useEffect(() => {
    return () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      setAvatarError(
        "Unsupported image format. Use JPG, PNG, WEBP or GIF."
      );
      event.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      setAvatarError("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setAvatarError(null);
    setFormError(null);
  }

  function removeAvatar() {
    setAvatarFile(null);
    setAvatarPreview(null);
    setAvatarError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    if (password !== confirmPassword) {
      confirmPasswordRef.current?.focus();
      return;
    }

    const formdata = new FormData(e.currentTarget);
    let imageUrl: string | null = null;

    if (avatarFile) {
      setIsUploading(true);

      try {
        const uploadData = new FormData();
        uploadData.append("image", avatarFile);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result?.error || "Failed to upload profile picture.");
        }

        imageUrl = result.url;
      } catch (error) {
        setFormError(
          error instanceof Error
            ? error.message
            : "Failed to upload profile picture. Please try again."
        );
        return;
      } finally {
        setIsUploading(false);
      }
    }

    const name = formdata.get("name");
    const email = formdata.get("email");
    const submittedPassword = formdata.get("password");
    const role = formdata.get("accountType");

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof submittedPassword !== "string" ||
      !submittedPassword ||
      (role !== "buyer" && role !== "seller")
    ) {
      setFormError("Please complete all required signup fields.");
      return;
    }

    const { data, error } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password: submittedPassword,
      role:role,
      isApprovedseller: "pending",
      image: imageUrl ?? undefined,
      termsAccepted: formdata.get("terms") === "on",
    });

     if (data) {
      toast.success("successfully sign-up", {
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
      redirect("/dashboard");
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
            aria-labelledby="signup-heading"
            className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-[0_24px_60px_-28px_rgba(6,78,59,0.35)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-light-primary via-emerald-400 to-accent"
            />

            <div className="mb-7 flex flex-col items-center gap-2.5 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-3 py-1 font-label text-label-md text-light-on-primary-container">
                <MdPersonAdd className="text-[16px]" aria-hidden="true" />
                <span>Join the Community</span>
              </span>
              <h1
                id="signup-heading"
                className="font-headline text-headline-lg-mobile text-light-on-surface text-balance"
              >
                Create your account
              </h1>
              <p className="max-w-xs font-body text-body-md text-light-on-surface-variant text-pretty">
                Start buying and selling quality pre-owned finds in your
                neighbourhood.
              </p>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <input type="hidden" name="isApprovedseller" value="pending" />

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Profile picture
                </span>
                <div className="flex items-center gap-4 rounded border border-light-outline-variant bg-light-background p-3.5">
                  {avatarPreview ? (
                    <Image
                      src={avatarPreview}
                      alt="Profile picture preview"
                      width={80}
                      height={80}
                      unoptimized
                      className="h-20 w-20 shrink-0 rounded-full border border-light-outline-variant object-cover"
                    />
                  ) : (
                    <span
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-dashed border-light-outline bg-light-surface-container-low text-light-outline"
                      aria-hidden="true"
                    >
                      <MdPerson className="text-[34px]" />
                    </span>
                  )}

                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        ref={fileInputRef}
                        id="signup-avatar"
                        name="avatar"
                        type="file"
                        accept={ALLOWED_AVATAR_TYPES.join(",")}
                        onChange={handleAvatarChange}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor="signup-avatar"
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary peer-focus-visible:ring-2 peer-focus-visible:ring-light-primary/40"
                      >
                        <MdCloudUpload
                          className="text-[18px]"
                          aria-hidden="true"
                        />
                        <span>{avatarFile ? "Change photo" : "Upload photo"}</span>
                      </label>

                      {avatarFile && (
                        <button
                          type="button"
                          onClick={removeAvatar}
                          className="inline-flex items-center justify-center gap-1.5 rounded px-2.5 py-2 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/40"
                        >
                          <MdDelete className="text-[18px]" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <p className="font-body text-[12px] leading-4.5 text-light-outline">
                      JPG, PNG, WEBP or GIF · Max 5 MB.
                    </p>
                  </div>
                </div>
                {avatarError && (
                  <p
                    role="alert"
                    className="font-body text-[12px] leading-4.5 text-error"
                  >
                    {avatarError}
                  </p>
                )}
              </div>

              <fieldset>
                <legend className="mb-1.5 font-label text-label-lg text-light-on-surface">
                  I&apos;m joining as
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  <label className="relative flex cursor-pointer items-center gap-2.5 rounded border border-light-outline-variant bg-light-background p-3.5 pr-9 transition-colors duration-state-change hover:border-light-primary has-checked:border-light-primary has-checked:bg-light-primary-container has-focus-visible:ring-2 has-focus-visible:ring-light-primary/40">
                    <input
                      type="radio"
                      name="accountType"
                      value="buyer"
                      defaultChecked
                      required
                      className="absolute right-3 top-3 h-5 w-5 cursor-pointer appearance-none rounded-full border-2 border-light-outline bg-light-surface transition-colors duration-state-change checked:border-[6px] checked:border-light-primary focus-visible:outline-none"
                    />
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded bg-light-primary text-light-on-primary"
                      aria-hidden="true"
                    >
                      <MdShoppingBag className="text-[20px]" />
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      Buyer
                    </span>
                  </label>

                  <label className="relative flex cursor-pointer items-center gap-2.5 rounded border border-light-outline-variant bg-light-background p-3.5 pr-9 transition-colors duration-state-change hover:border-light-primary has-checked:border-light-primary has-checked:bg-light-primary-container has-focus-visible:ring-2 has-focus-visible:ring-light-primary/40">
                    <input
                      type="radio"
                      name="accountType"
                      value="seller"
                      required
                      className="absolute right-3 top-3 h-5 w-5 cursor-pointer appearance-none rounded-full border-2 border-light-outline bg-light-surface transition-colors duration-state-change checked:border-[6px] checked:border-light-primary focus-visible:outline-none"
                    />
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded bg-accent text-on-accent"
                      aria-hidden="true"
                    >
                      <MdStorefront className="text-[20px]" />
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      Seller
                    </span>
                  </label>
                </div>
              </fieldset>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="signup-name"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Full name
                </label>
                <div className="relative">
                  <MdPerson
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-light-outline"
                    aria-hidden="true"
                  />
                  <input
                    id="signup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ayesha Rahman"
                    required
                    className="h-12 w-full rounded border border-light-outline-variant bg-light-background pl-11 pr-3.5 font-body text-body-lg text-light-on-surface placeholder:text-light-outline outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="signup-email"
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
                    id="signup-email"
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
                  htmlFor="signup-password"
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
                    id="signup-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    minLength={8}
                    required
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (formError) setFormError(null);
                    }}
                    aria-describedby="signup-password-hint"
                    className="h-12 w-full rounded border border-light-outline-variant bg-light-background pl-11 pr-12 font-body text-body-lg text-light-on-surface placeholder:text-light-outline outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary/20"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    aria-controls="signup-password"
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
                <p
                  id="signup-password-hint"
                  className="font-body text-[12px] leading-4.5 text-light-outline"
                >
                  Use at least 8 characters with a mix of letters and numbers.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="signup-confirm-password"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <MdLock
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-light-outline"
                    aria-hidden="true"
                  />
                  <input
                    ref={confirmPasswordRef}
                    id="signup-confirm-password"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    required
                    value={confirmPassword}
                    onChange={(event) => {
                      setConfirmPassword(event.target.value);
                      if (formError) setFormError(null);
                    }}
                    aria-invalid={passwordsMismatch || undefined}
                    aria-describedby={
                      passwordsMismatch
                        ? "signup-confirm-password-error"
                        : undefined
                    }
                    className={`h-12 w-full rounded border bg-light-background pl-11 pr-12 font-body text-body-lg text-light-on-surface placeholder:text-light-outline outline-none transition-colors duration-state-change focus:bg-light-surface focus:ring-2 ${
                      passwordsMismatch
                        ? "border-error focus:border-error focus:ring-error/20"
                        : "border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20"
                    }`}
                  />
                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    aria-pressed={showConfirmPassword}
                    aria-controls="signup-confirm-password"
                    onClick={() =>
                      setShowConfirmPassword((current) => !current)
                    }
                    className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm text-light-outline transition-colors duration-state-change hover:bg-light-surface-container-low hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                  >
                    {showConfirmPassword ? (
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
                {passwordsMismatch && (
                  <p
                    id="signup-confirm-password-error"
                    role="alert"
                    className="font-body text-[12px] leading-4.5 text-error"
                  >
                    Passwords do not match.
                  </p>
                )}
              </div>

              <div className="flex items-start gap-2.5">
                <input
                  id="signup-terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-light-primary"
                />
                <p className="font-body text-body-md text-light-on-surface-variant">
                  <label
                    htmlFor="signup-terms"
                    className="cursor-pointer select-none"
                  >
                    I agree to Bechedaw&apos;s
                  </label>{" "}
                  <Link
                    href="/#terms"
                    className="font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
                  >
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/#privacy"
                    className="font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded border border-error/30 bg-error/5 px-3.5 py-2.5 font-body text-body-md text-error"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={isUploading}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded bg-light-primary px-5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/50 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isUploading ? (
                  <>
                    <MdSync
                      className="animate-spin text-[18px]"
                      aria-hidden="true"
                    />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <MdArrowForward
                      className="text-[18px] transition-transform duration-state-change group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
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
                    <FcGoogle
                      className="shrink-0 text-[18px]"
                      aria-hidden="true"
                    />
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
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-label text-label-lg text-light-primary transition-colors duration-state-change hover:text-light-secondary"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </section>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-center font-body text-[12px] leading-4.5 text-light-on-surface-variant">
            <MdVerifiedUser
              className="text-[16px] text-light-primary"
              aria-hidden="true"
            />
            <span>Free to join · Verified sellers · Secure escrow</span>
          </p>
        </div>
      </main>

      <footer className="relative z-10 px-4 pb-6 text-center font-body text-label-md text-light-outline">
        © 2026 Bechedaw.com · Built for trusted local buying &amp; selling.
      </footer>
    </div>
  );
}
