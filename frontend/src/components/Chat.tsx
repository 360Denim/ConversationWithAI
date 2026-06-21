"use client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useState } from "react";
import { sendMessage } from "@/services/api";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] =
    useState<Message[]>([]);

  const [loading, setLoading] =
    useState(false);

  const handleSend = async () => {

    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {

      const response =
        await sendMessage(userMessage);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.response,
        },
      ]);

    } catch (error) {

      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong.",
        },
      ]);

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-5">
        AI Chat
      </h1>

      <div className="border rounded-lg h-[500px] overflow-y-auto p-4">

        {messages.map((msg, index) => (

          <div
            key={index}
            className="mb-4"
          >

            <strong>
              {msg.role === "user"
                ? "You"
                : "AI"}
              :
            </strong>

            <div className="prose max-w-none">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {msg.content}
  </ReactMarkdown>
</div>

          </div>

        ))}

        {loading && (
          <p>Thinking...</p>
        )}

      </div>

      <div className="flex gap-2 mt-4">

        <input
          type="text"
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
          placeholder="Type a message..."
          className="border p-2 flex-1 rounded"
        />

        <button
          onClick={handleSend}
          className="border px-4 rounded"
        >
          Send
        </button>

      </div>

    </div>
  );
}