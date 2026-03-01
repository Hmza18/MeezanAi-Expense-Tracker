"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { getLabel, type Locale } from "@/lib/constants/labels";

const INPUT_EXAMPLES = "e.g. Spent 0.600 on breakfast · Earned 3 BHD from run";

interface ChatInputProps {
  locale: Locale;
  onParse: (rawText: string) => Promise<void>;
  loading: boolean;
  placeholder?: string;
  /** Controlled value (used with Quick Add); when provided, onChange is required */
  value?: string;
  onChange?: (value: string) => void;
}

export function ChatInput({ locale, onParse, loading, placeholder, value: controlledValue, onChange }: ChatInputProps) {
  const [internalValue, setInternalValue] = useState("");
  const isControlled = controlledValue !== undefined && onChange !== undefined;
  const value = isControlled ? controlledValue : internalValue;
  const setValue = isControlled ? onChange : setInternalValue;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let text = value.trim();
    if (!text || loading) return;
    // If user typed only a number, assume BHD
    if (/^\d+(\.\d+)?$/.test(text)) {
      text = `Spent ${text} BHD`;
    }
    await onParse(text);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Label htmlFor="chat-input">{getLabel("addTransaction", locale)}</Label>
      <div className="flex gap-2">
        <textarea
          id="chat-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder ?? INPUT_EXAMPLES}
          disabled={loading}
          rows={2}
          className="flex min-h-[80px] w-full rounded-md border border-border bg-card px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y transition-colors duration-200"
        />
        <Button type="submit" disabled={loading || !value.trim()} size="lg" className="self-end transition-all duration-200">
          {loading ? "..." : getLabel("parse", locale)}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">{INPUT_EXAMPLES}</p>
    </form>
  );
}
