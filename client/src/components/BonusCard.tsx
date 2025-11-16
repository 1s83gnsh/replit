import { useState } from "react";
import { Wallet, QrCode } from "lucide-react";
import BarcodeModal from "./BarcodeModal";

interface BonusCardProps {
  balance: number;
  cardNumber?: string;
  userName?: string;
}

export default function BonusCard({ balance, cardNumber = "2040567891234", userName = "Иван Иванов" }: BonusCardProps) {
  const [showBarcode, setShowBarcode] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowBarcode(true)}
        className="w-full bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground shadow-lg hover-elevate active-elevate-2 text-left"
        data-testid="button-show-barcode"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            <span className="text-sm font-medium opacity-90">Доступно бонусов</span>
          </div>
          <QrCode className="w-5 h-5 opacity-75" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold" data-testid="text-bonus-balance">
            {balance.toLocaleString('ru-RU')}
          </span>
          <span className="text-lg opacity-90">₽</span>
        </div>
        <p className="text-sm mt-3 opacity-80">
          Нажмите для показа штрихкода карты
        </p>
      </button>

      <BarcodeModal
        open={showBarcode}
        onClose={() => setShowBarcode(false)}
        cardNumber={cardNumber}
        userName={userName}
      />
    </>
  );
}
