import { Calendar, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PromotionCardProps {
  title: string;
  description: string;
  validUntil: string;
  imageUrl?: string;
  isNew?: boolean;
}

export default function PromotionCard({
  title,
  description,
  validUntil,
  imageUrl,
  isNew,
}: PromotionCardProps) {
  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-sm border border-card-border hover-elevate">
      {imageUrl && (
        <div className="relative aspect-[16/9] bg-muted overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
            data-testid="img-promotion"
          />
          {isNew && (
            <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
              НОВОЕ
            </Badge>
          )}
        </div>
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-foreground mb-2" data-testid="text-promotion-title">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {description}
        </p>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span data-testid="text-promotion-valid">До {validUntil}</span>
          </div>
          <Button variant="ghost" size="sm" data-testid="button-promotion-details">
            Подробнее
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
