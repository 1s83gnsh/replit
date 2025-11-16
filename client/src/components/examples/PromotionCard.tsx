import PromotionCard from '../PromotionCard';

export default function PromotionCardExample() {
  return (
    <div className="grid gap-4 max-w-md">
      <PromotionCard
        title="Скидка 20% на молочные продукты"
        description="При покупке от 3 единиц молочной продукции получите скидку 20% на всю категорию"
        validUntil="15 ноября"
        isNew
      />
      <PromotionCard
        title="Двойные бонусы по выходным"
        description="Совершайте покупки в субботу и воскресенье и получайте удвоенные бонусы"
        validUntil="30 ноября"
      />
    </div>
  );
}
