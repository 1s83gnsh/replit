import { ShoppingBag } from "lucide-react";
import EmptyState from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="bg-card rounded-lg">
      <EmptyState
        icon={ShoppingBag}
        title="Нет покупок"
        description="Здесь будет отображаться история ваших покупок"
        actionLabel="Начать покупки"
        onAction={() => console.log("Action clicked")}
      />
    </div>
  );
}
