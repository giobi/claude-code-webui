import { useRef, useEffect } from "react";
import type { AllMessage } from "../../types";
import { isChatMessage } from "../../types";
import { ChatMessageComponent, LoadingComponent } from "../MessageComponents";

// ELI5 Mode: Only show chat messages (user + assistant), hide all technical details

interface ChatMessagesProps {
  messages: AllMessage[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    if (messagesEndRef.current && messagesEndRef.current.scrollIntoView) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Auto-scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // ELI5 Mode: Filter to only show chat messages
  const visibleMessages = messages.filter(isChatMessage);

  const renderMessage = (message: AllMessage, index: number) => {
    const key = `${message.timestamp}-${index}`;
    if (isChatMessage(message)) {
      return <ChatMessageComponent key={key} message={message} />;
    }
    return null;
  };

  return (
    <div
      ref={messagesContainerRef}
      className="flex-1 overflow-y-auto bg-white/70 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60 p-3 sm:p-6 mb-3 sm:mb-6 rounded-2xl shadow-sm backdrop-blur-sm flex flex-col"
    >
      {visibleMessages.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Spacer div to push messages to the bottom */}
          <div className="flex-1" aria-hidden="true"></div>
          {visibleMessages.map(renderMessage)}
          {isLoading && <LoadingComponent />}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center text-center text-slate-500 dark:text-slate-400">
      <div>
        <div className="text-6xl mb-6 opacity-60">
          <span role="img" aria-label="plant icon">
            🌱
          </span>
        </div>
        <p className="text-lg font-medium">Ciao! Sono Ortensia</p>
        <p className="text-sm mt-2 opacity-80">
          Scrivi un messaggio per iniziare
        </p>
      </div>
    </div>
  );
}
