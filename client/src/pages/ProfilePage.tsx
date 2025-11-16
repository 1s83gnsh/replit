import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import SettingsModal from "@/components/SettingsModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  User,
  Phone,
  Mail,
  Settings,
  LogOut,
  ChevronRight,
  Edit,
} from "lucide-react";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  // todo: remove mock functionality
  const [profile, setProfile] = useState({
    firstName: "Иван",
    lastName: "Иванов",
    phone: "+7 (999) 123-45-67",
    email: "ivan@example.com",
    bonusBalance: 1250,
    totalSpent: 12540,
    language: "ru",
    gender: "not_specified",
  });

  const handleSave = () => {
    console.log("Profile saved:", profile);
    setIsEditing(false);
  };

  const handleSettingsSave = (settings: { language: string; gender: string }) => {
    setProfile({ ...profile, ...settings });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header userName={`${profile.firstName} ${profile.lastName}`} notificationCount={2} />
      
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Профиль</h1>
          {!isEditing && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              data-testid="button-edit-profile"
            >
              <Edit className="w-4 h-4 mr-2" />
              Редактировать
            </Button>
          )}
        </div>

        <div className="bg-card rounded-xl p-6 shadow-sm border border-card-border space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-lg text-foreground" data-testid="text-profile-name">
                {profile.firstName} {profile.lastName}
              </p>
              <p className="text-sm text-muted-foreground">
                Активных бонусов: <span className="font-medium text-primary">{profile.bonusBalance}₽</span>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {isEditing ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Имя</Label>
                    <Input
                      id="firstName"
                      value={profile.firstName}
                      onChange={(e) =>
                        setProfile({ ...profile, firstName: e.target.value })
                      }
                      data-testid="input-edit-firstname"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Фамилия</Label>
                    <Input
                      id="lastName"
                      value={profile.lastName}
                      onChange={(e) =>
                        setProfile({ ...profile, lastName: e.target.value })
                      }
                      data-testid="input-edit-lastname"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Телефон</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    data-testid="input-edit-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    data-testid="input-edit-email"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <Button onClick={handleSave} className="flex-1" data-testid="button-save-profile">
                    Сохранить
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    data-testid="button-cancel-edit"
                  >
                    Отмена
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 p-3 rounded-lg hover-elevate">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Телефон</p>
                    <p className="font-medium text-foreground" data-testid="text-profile-phone">
                      {profile.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg hover-elevate">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground" data-testid="text-profile-email">
                      {profile.email}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 shadow-sm border border-card-border">
          <h3 className="font-semibold text-foreground mb-3">Статистика</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Всего потрачено</p>
              <p className="text-xl font-bold text-foreground" data-testid="text-total-spent">
                {profile.totalSpent.toLocaleString('ru-RU')} ₽
              </p>
            </div>
            <div className="bg-background rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Бонусов накоплено</p>
              <p className="text-xl font-bold text-primary" data-testid="text-bonus-accumulated">
                {profile.bonusBalance} ₽
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl overflow-hidden shadow-sm border border-card-border">
          <button
            className="w-full flex items-center justify-between p-4 hover-elevate active-elevate-2"
            onClick={() => setShowSettings(true)}
            data-testid="button-settings"
          >
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Настройки</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="border-t border-border" />
          <button
            className="w-full flex items-center justify-between p-4 hover-elevate active-elevate-2 text-destructive"
            onClick={() => console.log("Logout clicked")}
            data-testid="button-logout"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Выйти</span>
            </div>
          </button>
        </div>
      </main>

      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        currentLanguage={profile.language}
        currentGender={profile.gender}
        onSave={handleSettingsSave}
      />

      <BottomNav />
    </div>
  );
}
