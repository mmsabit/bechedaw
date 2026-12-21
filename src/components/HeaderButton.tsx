"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import AccountMenu from "./AccountMenu";

const HeaderButton = () => {
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    if (isPending) {
        return (
            <div className="sm:hidden h-10 pt-2 border-t border-light-outline-variant" />
        );
    }

    if (user) {
        return <AccountMenu compact />;
    }

    return (
        <div className="sm:hidden grid grid-cols-2 gap-2.5 pt-2 border-t border-light-outline-variant">
            <Link
              href="/login"
              
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg"
            >
              Login
            </Link>
            <Link
              href="/signup"
              
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Register
            </Link>
          </div>
    );
};

export default HeaderButton;