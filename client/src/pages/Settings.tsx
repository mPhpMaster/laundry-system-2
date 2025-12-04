import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Building, Bell, Shield, Palette } from "lucide-react";
import { useLanguage, Language, languageNames } from "@/lib/i18n";

export default function Settings() {
  const { toast } = useToast();
  const { t, language, setLanguage } = useLanguage();
  const [businessName, setBusinessName] = useState("LaundryPro");
  const [businessPhone, setBusinessPhone] = useState("+966 11 123 4567");
  const [businessEmail, setBusinessEmail] = useState("info@laundrypro.com");
  const [businessAddress, setBusinessAddress] = useState("123 Main Street, Riyadh, Saudi Arabia");
  
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [dailyReports, setDailyReports] = useState(false);

  const handleSaveGeneral = () => {
    console.log("Save general settings");
    toast({
      title: t.settings.settingsSaved,
      description: t.settings.settingsSavedDesc,
    });
  };

  const handleSaveNotifications = () => {
    console.log("Save notification settings");
    toast({
      title: t.settings.notificationsUpdated,
      description: t.settings.notificationsUpdatedDesc,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t.settings.title}</h1>
        <p className="text-muted-foreground">{t.settings.subtitle}</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general" data-testid="tab-general">
            <Building className="h-4 w-4 me-2" />
            {t.settings.general}
          </TabsTrigger>
          <TabsTrigger value="notifications" data-testid="tab-notifications">
            <Bell className="h-4 w-4 me-2" />
            {t.settings.notifications}
          </TabsTrigger>
          <TabsTrigger value="security" data-testid="tab-security">
            <Shield className="h-4 w-4 me-2" />
            {t.settings.security}
          </TabsTrigger>
          <TabsTrigger value="appearance" data-testid="tab-appearance">
            <Palette className="h-4 w-4 me-2" />
            {t.settings.appearance}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings.businessInfo}</CardTitle>
              <CardDescription>
                {t.settings.businessInfoDesc}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="businessName">{t.settings.businessName}</Label>
                  <Input
                    id="businessName"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    data-testid="input-business-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessPhone">{t.common.phone}</Label>
                  <Input
                    id="businessPhone"
                    value={businessPhone}
                    onChange={(e) => setBusinessPhone(e.target.value)}
                    data-testid="input-business-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessEmail">{t.common.email}</Label>
                  <Input
                    id="businessEmail"
                    type="email"
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    data-testid="input-business-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessAddress">{t.common.address}</Label>
                  <Input
                    id="businessAddress"
                    value={businessAddress}
                    onChange={(e) => setBusinessAddress(e.target.value)}
                    data-testid="input-business-address"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSaveGeneral} data-testid="button-save-general">
                  {t.settings.saveChanges}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings.notificationPrefs}</CardTitle>
              <CardDescription>
                {t.settings.notificationPrefsDesc}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>{t.settings.emailNotifications}</Label>
                    <p className="text-sm text-muted-foreground">
                      {t.settings.emailNotificationsDesc}
                    </p>
                  </div>
                  <Switch
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                    data-testid="switch-email-notifications"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>{t.settings.smsNotifications}</Label>
                    <p className="text-sm text-muted-foreground">
                      {t.settings.smsNotificationsDesc}
                    </p>
                  </div>
                  <Switch
                    checked={smsNotifications}
                    onCheckedChange={setSmsNotifications}
                    data-testid="switch-sms-notifications"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>{t.settings.orderAlerts}</Label>
                    <p className="text-sm text-muted-foreground">
                      {t.settings.orderAlertsDesc}
                    </p>
                  </div>
                  <Switch
                    checked={orderAlerts}
                    onCheckedChange={setOrderAlerts}
                    data-testid="switch-order-alerts"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>{t.settings.dailyReports}</Label>
                    <p className="text-sm text-muted-foreground">
                      {t.settings.dailyReportsDesc}
                    </p>
                  </div>
                  <Switch
                    checked={dailyReports}
                    onCheckedChange={setDailyReports}
                    data-testid="switch-daily-reports"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSaveNotifications} data-testid="button-save-notifications">
                  {t.settings.savePreferences}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings.securitySettings}</CardTitle>
              <CardDescription>
                {t.settings.securitySettingsDesc}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">{t.settings.currentPassword}</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    placeholder={t.settings.currentPassword}
                    data-testid="input-current-password"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">{t.settings.newPassword}</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder={t.settings.newPassword}
                    data-testid="input-new-password"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t.settings.confirmPassword}</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder={t.settings.confirmPassword}
                    data-testid="input-confirm-password"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button data-testid="button-update-password">
                  {t.settings.updatePassword}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>{t.settings.appearanceSettings}</CardTitle>
              <CardDescription>
                {t.settings.appearanceSettingsDesc}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-base">{t.settings.language}</Label>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t.settings.languageDesc}
                  </p>
                  <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
                    <SelectTrigger className="w-[200px]" data-testid="select-language">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(Object.keys(languageNames) as Language[]).map((lang) => (
                        <SelectItem key={lang} value={lang}>
                          {languageNames[lang]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-base">{t.settings.theme}</Label>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t.settings.themeDesc}
                  </p>
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        localStorage.setItem("theme", "light");
                        document.documentElement.classList.remove("dark");
                      }}
                      data-testid="button-theme-light"
                    >
                      {t.settings.light}
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        localStorage.setItem("theme", "dark");
                        document.documentElement.classList.add("dark");
                      }}
                      data-testid="button-theme-dark"
                    >
                      {t.settings.dark}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
