"use client";
import { useChat } from "@ai-sdk/react";
import React from "react";
import { useEffect, useRef } from "react";

export default function ChatPage() {
  const [input, setInput] = React.useState("");
  const { messages, sendMessage, status } = useChat();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const isLoading = status === "submitted" || status === "streaming";

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    sendMessage({
      role: "user",
      parts: [{ type: "text", text }],
    });
    setInput("");
  }

  return (
    <div>
      <h1 className="text-center text-3xl py-20">Kundservice Chat!</h1>

      <div className=" h-55 overflow-y-auto border p-3 rounded-2xl border-pink-300 mx-auto max-w-xl px-4 flex flex-col gap-5">
        {messages.map((message) => (
          <div className=" " key={message.id}>
            <p className="font-medium">
              {message.role === "user" ? "Du" : "Paw"}:
            </p>{" "}
            {message.parts
              .filter((p) => p.type === "text")
              .map((p, i) => (
                <span key={i}>{p.text}</span>
              ))}
          </div>
        ))}
        {isLoading && (
          <div>
            <em>Skriver...</em>
          </div>
        )}
        <div ref={bottomRef}></div>
      </div>

      <form
        className="flex justify-center items-center flex-col gap-10"
        onSubmit={onSubmit}
      >
        <input
          className="text-center p-3 border border-pink-500 bg-pink-100/50 w-85 rounded-2xl focus:outline-none mt-10"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Skriv din fråga..."
          type="text"
        />
        <button
          className="text-lg border px-10 py-1 rounded-xl cursor-pointer "
          type="submit"
        >
          Skicka fråga
        </button>
      </form>
    </div>
  );
}
