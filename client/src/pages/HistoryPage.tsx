import { useState } from "react";
import Header from "@/components/Header";
import PurchaseHistoryItem from "@/components/PurchaseHistoryItem";
import EmptyState from "@/components/EmptyState";
import BottomNav from "@/components/BottomNav";
import { ShoppingBag } from "lucide-react";

export default function HistoryPage() {
  // todo: remove mock functionality
  const [purchases] = useState([
    {
      id: 1,
      date: new Date("2024-11-01"),
      amount: 3500,
      bonusEarned: 175,
      storeName: "Супермаркет на Ленина",
    },
    {
      id: 2,
      date: new Date("2024-10-28"),
      amount: 1250,
      bonusEarned: 62,
      storeName: "Гипермаркет Центральный",
    },
    {
      id: 3,
      date: new Date("2024-10-25"),
      amount: 890,
      bonusEarned: 44,
      storeName: "Супермаркет на Ленина",
    },
    {
      id: 4,
      date: new Date("2024-10-20"),
      amount: 2150,
      bonusEarned: 107,
      storeName: "Магазин у дома",
    },
    {
      id: 5,
      date: new Date("2024-10-15"),
      amount: 4200,
      bonusEarned: 210,
      storeName: "Гипермаркет Центральный",
    },
  ]);

  const totalSpent = purchases.reduce((sum, p) => sum + p.amount, 0);
  const totalBonusEarned = purchases.reduce((sum, p) => sum + p.bonusEarned, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header userName="Иван Иванов" notificationCount={2} />
      
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">История покупок</h1>
          <div className="flex gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Всего потрачено: </span>
              <span className="font-semibold text-foreground" data-testid="text-total-spent">
                {totalSpent.toLocaleString('ru-RU')} ₽
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Начислено: </span>
              <span className="font-semibold text-primary" data-testid="text-total-earned">
                {totalBonusEarned} бонусов
              </span>
            </div>
          </div>
        </div>

        {purchases.length > 0 ? (
          <div className="bg-card rounded-xl overflow-hidden shadow-sm border border-card-border">
            {purchases.map((purchase) => (
              <PurchaseHistoryItem
                key={purchase.id}
                date={purchase.date}
                amount={purchase.amount}
                bonusEarned={purchase.bonusEarned}
                storeName={purchase.storeName}
              />
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-xl">
            <EmptyState
              icon={ShoppingBag}
              title="Нет покупок"
              description="Здесь будет отображаться история ваших покупок и начисленные бонусы"
            />
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
