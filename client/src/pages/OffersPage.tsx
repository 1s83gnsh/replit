import Header from "@/components/Header";
import PersonalOfferCard from "@/components/PersonalOfferCard";
import EmptyState from "@/components/EmptyState";
import BottomNav from "@/components/BottomNav";
import { Gift } from "lucide-react";

export default function OffersPage() {
  // todo: remove mock functionality
  const offers = [
    {
      id: 1,
      title: "Скидка на любимые товары",
      description: "Специально для вас - дополнительная скидка на товары, которые вы покупаете чаще всего",
      discount: "-15%",
      validUntil: "10 ноября",
    },
    {
      id: 2,
      title: "Бонус за покупку от 2000₽",
      description: "Совершите покупку на сумму от 2000₽ и получите 200 бонусных рублей",
      discount: "+200₽",
      validUntil: "5 ноября",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header userName="Иван Иванов" notificationCount={2} />
      
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Персональные предложения
          </h1>
          <p className="text-sm text-muted-foreground">
            Специальные предложения только для вас
          </p>
        </div>

        {offers.length > 0 ? (
          <div className="grid gap-4">
            {offers.map((offer) => (
              <PersonalOfferCard
                key={offer.id}
                title={offer.title}
                description={offer.description}
                discount={offer.discount}
                validUntil={offer.validUntil}
              />
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-xl">
            <EmptyState
              icon={Gift}
              title="Нет персональных предложений"
              description="Совершайте покупки, и мы подберем для вас специальные предложения"
            />
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
