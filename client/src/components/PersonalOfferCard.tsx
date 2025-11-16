import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PersonalOfferCardProps {
  title: string;
  description: string;
  discount: string;
  validUntil: string;
}

export default function PersonalOfferCard({
  title,
  description,
  discount,
  validUntil,
}: PersonalOfferCardProps) {
  return (
    <div className="bg-card rounded-xl p-4 border-2 border-primary/30 shadow-sm">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Star className="w-5 h-5 text-primary fill-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-primary uppercase tracking-wide">
              Персональное предложение
            </span>
          </div>
          <h3 className="font-semibold text-foreground" data-testid="text-offer-title">
            {title}
          </h3>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-3">{description}</p>
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-2xl font-bold text-primary" data-testid="text-offer-discount">
            {discount}
          </span>
          <p className="text-xs text-muted-foreground mt-1">
            Действует до {validUntil}
          </p>
        </div>
        <Button size="sm" data-testid="button-offer-activate">
          Активировать
        </Button>
      </div>
    </div>
  );
}
