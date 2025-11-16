import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BarcodeModalProps {
  open: boolean;
  onClose: () => void;
  cardNumber: string;
  userName: string;
}

export default function BarcodeModal({ open, onClose, cardNumber, userName }: BarcodeModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-center">Карта лояльности</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={onClose}
            data-testid="button-close-barcode"
          >
            <X className="w-5 h-5" />
          </Button>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Владелец карты</p>
            <p className="font-semibold text-foreground" data-testid="text-card-owner">
              {userName}
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 border-2 border-primary/20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-full aspect-[3/1] bg-white rounded-lg flex items-center justify-center overflow-hidden p-2">
                <svg
                  viewBox="0 0 300 100"
                  className="w-full h-full"
                  data-testid="barcode-image"
                >
                  {/* Штрихкод */}
                  {[...Array(13)].map((_, i) => (
                    <rect
                      key={i}
                      x={10 + i * 20}
                      y="10"
                      width={i % 2 === 0 ? "8" : "4"}
                      height="60"
                      fill="black"
                    />
                  ))}
                  <text
                    x="150"
                    y="90"
                    textAnchor="middle"
                    fontSize="14"
                    fill="black"
                    fontFamily="monospace"
                  >
                    {cardNumber}
                  </text>
                </svg>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Номер карты</p>
                <p className="text-lg font-mono font-semibold text-foreground tracking-wider" data-testid="text-card-number">
                  {cardNumber}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground px-4">
            Предъявите этот штрихкод на кассе для начисления бонусов
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
