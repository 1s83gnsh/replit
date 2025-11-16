import { ShoppingBag } from "lucide-react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

interface PurchaseHistoryItemProps {
  date: Date;
  amount: number;
  bonusEarned: number;
  storeName?: string;
}

export default function PurchaseHistoryItem({
  date,
  amount,
  bonusEarned,
  storeName,
}: PurchaseHistoryItemProps) {
  return (
    <div
      className="flex items-start gap-4 p-4 border-b border-border last:border-0"
      data-testid={`item-purchase-${date.getTime()}`}
    >
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
        <ShoppingBag className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium text-foreground" data-testid="text-purchase-date">
              {format(date, "d MMMM yyyy", { locale: ru })}
            </p>
            {storeName && (
              <p className="text-sm text-muted-foreground mt-1">{storeName}</p>
            )}
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-semibold text-foreground" data-testid="text-purchase-amount">
              {amount.toLocaleString('ru-RU')} ₽
            </p>
            <p className="text-sm text-primary font-medium mt-1" data-testid="text-bonus-earned">
              +{bonusEarned} бонусов
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
