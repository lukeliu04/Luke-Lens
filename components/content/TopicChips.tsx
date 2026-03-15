"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export type DevScienceTopic = "all" | "autism" | "neuroscience" | "child_development" | "child_psychology";

const TOPICS: DevScienceTopic[] = [
  "all",
  "autism",
  "neuroscience",
  "child_development",
  "child_psychology",
];

interface TopicChipsProps {
  value: DevScienceTopic;
  onChange: (v: DevScienceTopic) => void;
}

export function TopicChips({ value, onChange }: TopicChipsProps) {
  const t = useTranslations("devScience");
  const tCommon = useTranslations("common");

  const label = (key: DevScienceTopic) => {
    if (key === "all") return tCommon("all");
    const map: Record<Exclude<DevScienceTopic, "all">, string> = {
      autism: t("autism"),
      neuroscience: t("neuroscience"),
      child_development: t("childDevelopment"),
      child_psychology: t("childPsychology"),
    };
    return map[key];
  };

  return (
    <div className="flex flex-wrap gap-2">
      {TOPICS.map((topic) => (
        <Button
          key={topic}
          variant={value === topic ? "default" : "outline"}
          size="sm"
          onClick={() => onChange(topic)}
          className={cn(value === topic && "bg-accent text-accent-foreground hover:bg-accent/90")}
        >
          {label(topic)}
        </Button>
      ))}
    </div>
  );
}
