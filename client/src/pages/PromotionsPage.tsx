import { useState } from "react";
import Header from "@/components/Header";
import PromotionCard from "@/components/PromotionCard";
import BottomNav from "@/components/BottomNav";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function PromotionsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // todo: remove mock functionality
  const promotions = [
    {
      id: 1,
      title: "Скидка 20% на молочные продукты",
      description: "При покупке от 3 единиц молочной продукции получите скидку 20% на всю категорию",
      validUntil: "15 ноября",
      isNew: true,
    },
    {
      id: 2,
      title: "Двойные бонусы по выходным",
      description: "Совершайте покупки в субботу и воскресенье и получайте удвоенные бонусы на все товары",
      validUntil: "30 ноября",
      isNew: false,
    },
    {
      id: 3,
      title: "Специальная цена на хлеб",
      description: "Свежий хлеб по специальной цене каждый день с 8:00 до 10:00",
      validUntil: "31 декабря",
      isNew: false,
    },
    {
      id: 4,
      title: "3 по цене 2 на кофе",
      description: "Купите 3 упаковки кофе и заплатите только за 2",
      validUntil: "20 ноября",
      isNew: true,
    },
  ];

  const filteredPromotions = promotions.filter((promo) =>
    promo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    promo.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header userName="Иван Иванов" notificationCount={2} />
      
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-4">Акции и скидки</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Поиск акций..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-promotions"
            />
          </div>
        </div>

        <div className="grid gap-4">
          {filteredPromotions.map((promo) => (
            <PromotionCard
              key={promo.id}
              title={promo.title}
              description={promo.description}
              validUntil={promo.validUntil}
              isNew={promo.isNew}
            />
          ))}
        </div>

        {filteredPromotions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Акции не найдены</p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
