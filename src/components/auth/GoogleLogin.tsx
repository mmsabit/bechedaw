"use client";

import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { MdSync } from "react-icons/md";
import { toast, Bounce } from "react-toastify";

const GoogleLogin = () => {
  const [isSigningIn, setIsSigningIn] = useState(false);

  const GoogleSignIn = async () => {
    setIsSigningIn(true);

    try {
      const { data, error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });

      if (error) {
        toast.error(error.message || "Unable to sign in with Google.", {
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
        setIsSigningIn(false);
        return;
      }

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
    } catch {
      toast.error("Unable to sign in with Google.", {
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
      setIsSigningIn(false);
    }
  };

  return (
    <button
      type="button"
      aria-label="Continue with Google"
      disabled={isSigningIn}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-3 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-70"
      onClick={GoogleSignIn}
    >
      {isSigningIn ? (
        <>
          <MdSync className="animate-spin text-[18px]" aria-hidden="true" />
          <span>Connecting...</span>
        </>
      ) : (
        <>
          <FcGoogle className="shrink-0 text-[18px]" aria-hidden="true" />
          <span>Sign in With Google</span>
        </>
      )}
    </button>
  );
};

export default GoogleLogin;
