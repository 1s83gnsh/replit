import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useState } from "react";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  currentLanguage?: string;
  currentGender?: string;
  onSave?: (settings: { language: string; gender: string }) => void;
}

export default function SettingsModal({
  open,
  onClose,
  currentLanguage = "ru",
  currentGender = "not_specified",
  onSave,
}: SettingsModalProps) {
  const [language, setLanguage] = useState(currentLanguage);
  const [gender, setGender] = useState(currentGender);

  const handleSave = () => {
    console.log("Settings saved:", { language, gender });
    onSave?.({ language, gender });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Настройки</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={onClose}
            data-testid="button-close-settings"
          >
            <X className="w-5 h-5" />
          </Button>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <Label htmlFor="language">Язык приложения</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language" data-testid="select-language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ru">Русский</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="kk">Қазақша</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Пол</Label>
            <RadioGroup value={gender} onValueChange={setGender}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" data-testid="radio-male" />
                <Label htmlFor="male" className="font-normal cursor-pointer">
                  Мужской
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" data-testid="radio-female" />
                <Label htmlFor="female" className="font-normal cursor-pointer">
                  Женский
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value="not_specified"
                  id="not_specified"
                  data-testid="radio-not-specified"
                />
                <Label htmlFor="not_specified" className="font-normal cursor-pointer">
                  Не указан
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex gap-2 pt-2">
            <Button onClick={handleSave} className="flex-1" data-testid="button-save-settings">
              Сохранить
            </Button>
            <Button variant="outline" onClick={onClose} data-testid="button-cancel-settings">
              Отмена
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
