import React, { useState, useEffect } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Bot, User, Apple, Banana, Carrot, Milk, Soup } from "lucide-react";

type ChatMessageProps = {
  role: "user" | "assistant";
  content: string;
};

const foodIcons = [Apple, Banana, Carrot, Milk, Soup];

const AnimatedContent = ({ content }: { content: string }) => {
  const [displayedContent, setDisplayedContent] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < content.length) {
      const interval = setInterval(() => {
        const nextChunkIndex = Math.min(currentIndex + 5, content.length);
        const chunk = content.substring(currentIndex, nextChunkIndex);
        
        let shuffleCount = 0;
        const shuffleInterval = setInterval(() => {
          if (shuffleCount >= 5) {
            clearInterval(shuffleInterval);
            setDisplayedContent(prev => prev.slice(0, prev.length - chunk.length) + chunk);
            setCurrentIndex(nextChunkIndex);
            return;
          }

          const shuffledChunk = Array.from({ length: chunk.length }).map(() => {
            const Icon = foodIcons[Math.floor(Math.random() * foodIcons.length)];
            return <Icon key={crypto.randomUUID()} className="inline-block h-4 w-4" />;
          });
          
          setDisplayedContent(prev => prev.slice(0, prev.length - chunk.length) + (shuffledChunk as any));
          shuffleCount++;
        }, 100);

      }, 200 * 5); // delay for next chunk

      return () => clearInterval(interval);
    }
  }, [currentIndex, content]);

   useEffect(() => {
    // Initial content set for animation
     if(content.length > 0 && currentIndex === 0){
        const firstChunk = content.substring(0, Math.min(5, content.length));
        const shuffledChunk = Array.from({ length: firstChunk.length }).map(() => {
            const Icon = foodIcons[Math.floor(Math.random() * foodIcons.length)];
            return <Icon key={crypto.randomUUID()} className="inline-block h-4 w-4" />;
        });
        setDisplayedContent(shuffledChunk as any);
     }
   }, [content, currentIndex]);


  return <p className="text-sm">{displayedContent}</p>;
};


export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user";

  // New messages from assistant will animate. Initial message will not.
  const [isNew, setIsNew] = useState(true);
  useEffect(() => {
    setIsNew(false);
  }, []);

  const shouldAnimate = !isUser && isNew && content !== "Hello! I'm NutriSage, your AI health assistant. How can I help you with your diet and nutrition today?";

  return (
    <div className={cn("flex items-start gap-3", isUser && "justify-end")}>
      {!isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot size={20} />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "rounded-lg px-4 py-2 max-w-[80%] whitespace-pre-wrap break-words shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-foreground"
        )}
      >
        {shouldAnimate ? <AnimatedContent content={content} /> : <p className="text-sm">{content}</p>}
      </div>
      {isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback>
            <User size={20} />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

export function LoadingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback className="bg-primary text-primary-foreground">
          <Bot size={20} />
        </AvatarFallback>
      </Avatar>
      <div className="rounded-lg px-4 py-3 bg-muted flex items-center space-x-2 shadow-sm">
        <span className="h-2 w-2 bg-primary rounded-full animate-pulse [animation-delay:-0.3s]"></span>
        <span className="h-2 w-2 bg-primary rounded-full animate-pulse [animation-delay:-0.15s]"></span>
        <span className="h-2 w-2 bg-primary rounded-full animate-pulse"></span>
      </div>
    </div>
  );
}
