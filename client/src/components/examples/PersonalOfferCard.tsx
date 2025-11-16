import PersonalOfferCard from '../PersonalOfferCard';

export default function PersonalOfferCardExample() {
  return (
    <div className="grid gap-4 max-w-md">
      <PersonalOfferCard
        title="Скидка на любимые товары"
        description="Специально для вас - дополнительная скидка на товары, которые вы покупаете чаще всего"
        discount="-15%"
        validUntil="10 ноября"
      />
    </div>
  );
}
