import { useState } from "react";
import Header from "@/components/Header";
import BonusCard from "@/components/BonusCard";
import PromotionCard from "@/components/PromotionCard";
import BottomNav from "@/components/BottomNav";
import { ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  // todo: remove mock functionality
  const [user] = useState({
    firstName: "Иван",
    lastName: "Иванов",
    bonusBalance: 1250,
  });

  const recentPromotions = [
    {
      id: 1,
      title: "Скидка 20% на молочные продукты",
      description: "При покупке от 3 единиц молочной продукции получите скидку 20%",
      validUntil: "15 ноября",
      isNew: true,
    },
    {
      id: 2,
      title: "Двойные бонусы по выходным",
      description: "Совершайте покупки в субботу и воскресенье и получайте удвоенные бонусы",
      validUntil: "30 ноября",
      isNew: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header userName={`${user.firstName} ${user.lastName}`} notificationCount={2} />
      
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <BonusCard 
          balance={user.bonusBalance}
          cardNumber="2040567891234"
          userName={`${user.firstName} ${user.lastName}`}
        />

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">Актуальные акции</h2>
            <Link href="/promotions">
              <Button variant="ghost" size="sm" data-testid="link-all-promotions">
                Все акции
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-4">
            {recentPromotions.map((promo) => (
              <PromotionCard
                key={promo.id}
                title={promo.title}
                description={promo.description}
                validUntil={promo.validUntil}
                isNew={promo.isNew}
              />
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-6">
          <h3 className="font-semibold text-lg text-foreground mb-2">
            Приглашайте друзей
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Получите 100 бонусных рублей за каждого приглашенного друга
          </p>
          <Button size="sm" data-testid="button-invite-friend">
            Пригласить друга
          </Button>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
