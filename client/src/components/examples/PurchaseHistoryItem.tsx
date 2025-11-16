import PurchaseHistoryItem from '../PurchaseHistoryItem';

export default function PurchaseHistoryItemExample() {
  return (
    <div className="bg-card rounded-lg overflow-hidden">
      <PurchaseHistoryItem
        date={new Date('2024-11-01')}
        amount={3500}
        bonusEarned={175}
        storeName="Супермаркет на Ленина"
      />
      <PurchaseHistoryItem
        date={new Date('2024-10-28')}
        amount={1250}
        bonusEarned={62}
        storeName="Гипермаркет Центральный"
      />
    </div>
  );
}
