import { Link } from "@/lib/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

interface SectionCardProps {
  href: string;
  title: string;
  description: string;
  linkLabel?: string;
  className?: string;
}

export function SectionCard({ href, title, description, linkLabel = "View daily briefing →", className }: SectionCardProps) {
  return (
    <Link href={href} className={cn("block transition-opacity hover:opacity-90", className)}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <span className="text-sm font-medium text-accent">{linkLabel}</span>
        </CardContent>
      </Card>
    </Link>
  );
}
