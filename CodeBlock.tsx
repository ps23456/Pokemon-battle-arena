"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  className?: string;
}

export function CodeBlock({ code, className }: CodeBlockProps) {
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  const fallbackCopyToClipboard = () => {
    const textarea = document.createElement('textarea');
    textarea.value = code;
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <div className={cn("relative group", className)}>
      <pre className="bg-muted text-muted-foreground p-4 rounded-md overflow-x-auto text-sm font-code">
        <code>{code}</code>
      </pre>
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={copyToClipboard}
      >
        {hasCopied ? <Check className="text-green-500" /> : <Copy />}
        <span className="sr-only">Copy code</span>
      </Button>
      {/* Hidden textarea for fallback copy method */}
      <textarea
        style={{ position: 'absolute', left: '-9999px' }}
        readOnly
      />
    </div>
  );
}
