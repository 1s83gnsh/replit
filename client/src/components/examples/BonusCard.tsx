import BonusCard from '../BonusCard';

export default function BonusCardExample() {
  return (
    <BonusCard 
      balance={1250} 
      cardNumber="2040567891234"
      userName="Иван Иванов"
    />
  );
}
