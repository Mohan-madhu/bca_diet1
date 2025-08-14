
import React, { useState, useEffect } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Bot,
  User,
  Apple,
  Banana,
  Carrot,
  Milk,
  Soup,
  Grape,
  Citrus,
  Egg,
  Pizza,
  Sandwich,
  Cookie,
  Beef,
  CupSoda,
  IceCream,
  Salad,
} from "lucide-react";

type ChatMessageProps = {
  role: "user" | "assistant";
  content: string;
};

const foodIcons = [
  Apple,
  Banana,
  Carrot,
  Milk,
  Soup,
  Grape,
  Citrus,
  Egg,
  Pizza,
  Sandwich,
  Cookie,
  Beef,
  CupSoda,
  IceCream,
  Salad,
];

const AnimatedContent = ({ content }: { content: string }) => {
  const [displayedContent, setDisplayedContent] = useState<React.ReactNode>("");

  useEffect(() => {
    let currentText = "";
    let currentIndex = 0;
    const chunkSize = 5;
    const shuffleCycles = 5;
    const shuffleInterval = 150;
    const revealInterval = 4000;

    const animate = () => {
      if (currentIndex >= content.length) {
        setDisplayedContent(content);
        return;
      }

      const chunk = content.substring(
        currentIndex,
        Math.min(currentIndex + chunkSize, content.length)
      );
      let currentShuffleCycle = 0;

      const shuffle = () => {
        if (currentShuffleCycle >= shuffleCycles) {
          currentText += chunk;
          setDisplayedContent(currentText);
          currentIndex += chunkSize;
          setTimeout(animate, revealInterval);
          return;
        }

        const shuffledChunk = Array.from({ length: chunk.length }).map(() => {
          const IconComponent =
            foodIcons[Math.floor(Math.random() * foodIcons.length)];
          return (
            <IconComponent
              key={crypto.randomUUID()}
              className="inline-block h-4 w-4"
            />
          );
        });

        setDisplayedContent(
          <>
            {currentText}
            {shuffledChunk}
          </>
        );

        currentShuffleCycle++;
        setTimeout(shuffle, shuffleInterval);
      };

      shuffle();
    };

    animate();
  }, [content]);

  return <p className="text-sm whitespace-pre-wrap">{displayedContent}</p>;
};

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user";

  const [isNew, setIsNew] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsNew(false), 100);
    return () => clearTimeout(timer);
  }, []);

  const shouldAnimate =
    !isUser &&
    isNew &&
    content !==
      "Hello! I'm NutriSage, your AI health assistant. How can I help you with your diet and nutrition today?";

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
          "rounded-lg px-4 py-2 max-w-[80%] break-words shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-foreground"
        )}
      >
        {shouldAnimate ? (
          <AnimatedContent content={content} />
        ) : (
          <p className="text-sm whitespace-pre-wrap">{content}</p>
        )}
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
  const [icons, setIcons] = useState<(typeof foodIcons)[number][]>([Apple, Banana, Carrot]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIcons([
        foodIcons[Math.floor(Math.random() * foodIcons.length)],
        foodIcons[Math.floor(Math.random() * foodIcons.length)],
        foodIcons[Math.floor(Math.random() * foodIcons.length)],
      ]);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-start gap-3">
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback className="bg-primary text-primary-foreground">
          <Bot size={20} />
        </AvatarFallback>
      </Avatar>
      <div className="rounded-lg px-4 py-3 bg-muted flex items-center space-x-2 shadow-sm">
        {icons.map((Icon, i) => (
          <div
            key={i}
            className="animate-pulse"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            {React.createElement(Icon, { className: "h-4 w-4 text-primary" })}
          </div>
        ))}
      </div>
    </div>
  );
}
