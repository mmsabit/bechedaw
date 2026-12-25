"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  MdAutoAwesome,
  MdChat,
  MdClose,
  MdSend,
  MdSmartToy,
} from "react-icons/md";
import { formatPrice, type ProductListing } from "@/lib/listing";
import { clientAuthHeaders } from "@/lib/client-token";

type ChatResponse = {
  conversationId: string;
  message: string;
  listings: ProductListing[];
};

export default function AIShoppingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [conversationId, setConversationId] = useState<string>();
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [response, setResponse] = useState("");
  const [listings, setListings] = useState<ProductListing[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    inputRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isLoading) return;

    setIsLoading(true);
    setError("");
    setSubmittedMessage(trimmedMessage);

    try {
      const headers = await clientAuthHeaders({
        "Content-Type": "application/json",
      });
      const result = await fetch("/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({
          message: trimmedMessage,
          conversationId,
        }),
      });

      const data = (await result.json()) as ChatResponse & { message?: string };
      if (!result.ok) {
        throw new Error(data.message || "The AI assistant is unavailable.");
      }

      setConversationId(data.conversationId);
      setResponse(data.message);
      setListings(Array.isArray(data.listings) ? data.listings : []);
      setMessage("");
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : "The AI assistant is unavailable.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      id="ai-assistant"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {isOpen ? (
        <section
          id="ai-assistant-chat"
          aria-label="Bechedaw AI shopping assistant"
          className="flex h-128 max-h-[calc(100vh-7.5rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface shadow-2xl sm:w-96"
        >
          <div className="flex items-center gap-2.5 border-b border-light-outline-variant px-4 py-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary"
              aria-hidden="true"
            >
              <MdAutoAwesome className="text-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-title text-label-lg text-light-on-surface">
                Bechedaw Assistant
              </p>
              <p className="font-body text-label-sm text-light-primary">
                Online · Live listing data
              </p>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-light-background p-4">
            {!submittedMessage && !isLoading && !response && !error ? (
              <div className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-primary-container text-light-primary"
                  aria-hidden="true"
                >
                  <MdSmartToy className="text-[16px]" />
                </span>
                <div className="max-w-[85%] rounded-lg rounded-tl-sm border border-light-outline-variant bg-light-surface px-4 py-2.5">
                  <p className="font-body text-body-md text-light-on-surface">
                    Hi! Tell me what you&apos;re looking for, your budget, or
                    your location, and I&apos;ll find matching listings.
                  </p>
                </div>
              </div>
            ) : null}

            {submittedMessage && (
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-lg rounded-tr-sm bg-light-primary px-4 py-2.5 text-light-on-primary">
                  <p className="whitespace-pre-wrap wrap-break-word font-body text-body-md">
                    {submittedMessage}
                  </p>
                </div>
              </div>
            )}

            {(isLoading || response) && (
              <div className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-primary-container text-light-primary"
                  aria-hidden="true"
                >
                  <MdSmartToy className="text-[16px]" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  {isLoading ? (
                    <div className="rounded-lg rounded-tl-sm border border-light-outline-variant bg-light-surface px-4 py-3">
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Checking live listings...
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-lg rounded-tl-sm border border-light-outline-variant bg-light-surface px-4 py-2.5">
                      <p className="whitespace-pre-wrap wrap-break-word font-body text-body-md text-light-on-surface">
                        {response}
                      </p>
                    </div>
                  )}

                  {!isLoading && listings.length > 0 && (
                    <div className="grid grid-cols-1 gap-2">
                      {listings.slice(0, 4).map((listing) => {
                        const firstImage = listing.images
                          ?.split(",")[0]
                          ?.trim();
                        return (
                          <Link
                            key={listing._id}
                            href={`/listing/${encodeURIComponent(listing._id)}`}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface p-2.5 transition-colors hover:border-light-primary"
                          >
                            {firstImage ? (
                              <Image
                                src={firstImage}
                                alt={listing.title}
                                width={48}
                                height={48}
                                unoptimized
                                className="h-12 w-12 shrink-0 rounded-sm object-cover"
                              />
                            ) : (
                              <span className="h-12 w-12 shrink-0 rounded-sm bg-light-surface-container" />
                            )}
                            <div className="min-w-0">
                              <p className="truncate font-title text-label-lg text-light-on-surface">
                                {listing.title}
                              </p>
                              <p className="tabular-nums font-headline text-label-lg text-light-primary">
                                {formatPrice(Number(listing.price) || 0)}
                              </p>
                              <p className="truncate font-body text-label-sm text-light-on-surface-variant">
                                {listing.location} · {listing.condition}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded border border-error/20 bg-error/10 px-3 py-2 font-body text-body-sm text-error"
              >
                {error}
              </p>
            )}
          </div>

          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-light-outline-variant bg-light-surface p-3"
          >
            <input
              ref={inputRef}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="ask what you want to know"
              aria-label="Message the Bechedaw AI shopping assistant"
              className="min-w-0 flex-1 rounded border border-light-outline-variant bg-light-background px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline outline-none transition-colors focus:border-light-primary"
            />
            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded bg-light-primary text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <MdSend className="text-[20px]" aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="ai-assistant-chat"
        aria-label={
          isOpen
            ? "Close Bechedaw AI shopping assistant"
            : "Open Bechedaw AI shopping assistant"
        }
        className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary shadow-lg transition-all duration-state-change hover:scale-105 hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <MdClose className="text-[26px]" aria-hidden="true" />
        ) : (
          <MdChat className="text-[26px]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
