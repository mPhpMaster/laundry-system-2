import { useLocation, Link } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  LayoutDashboard,
  ShoppingCart,
  ShoppingBag,
  Users,
  Sparkles,
  UserCircle,
  Settings,
  LogOut,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function AppSidebar() {
  const [location] = useLocation();
  const { t, isRTL } = useLanguage();

  const mainNavItems = [
    { title: t.nav.dashboard, url: "/", icon: LayoutDashboard },
    { title: t.nav.pos, url: "/pos", icon: ShoppingCart },
    { title: t.nav.orders, url: "/orders", icon: ShoppingBag },
    { title: t.nav.customers, url: "/customers", icon: Users },
    { title: t.nav.services, url: "/services", icon: Sparkles },
    { title: t.nav.staff, url: "/staff", icon: UserCircle },
  ];

  const settingsNavItems = [
    { title: t.nav.settings, url: "/settings", icon: Settings },
  ];

  return (
    <Sidebar side={isRTL ? "right" : "left"}>
      <SidebarHeader className="p-4">
        <Link href="/">
          <div className={`flex items-center gap-3 cursor-pointer ${isRTL ? 'flex-row-reverse' : ''}`} data-testid="link-home">
            <div className="p-2 rounded-lg bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <h1 className="font-semibold text-lg">{t.app.name}</h1>
              <p className="text-xs text-muted-foreground">{t.app.tagline}</p>
            </div>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className={isRTL ? 'text-right' : 'text-left'}>{t.nav.mainMenu}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-nav-${item.url.replace('/', '') || 'dashboard'}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={isRTL ? 'text-right' : 'text-left'}>{t.nav.system}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsNavItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-nav-${item.url.replace('/', '')}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className={`w-full justify-start gap-3 h-auto p-2 ${isRTL ? 'flex-row-reverse' : ''}`} data-testid="button-user-menu">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                  MA
                </AvatarFallback>
              </Avatar>
              <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                <p className="text-sm font-medium">Mohammed Ahmed</p>
                <p className="text-xs text-muted-foreground">{t.roles.admin}</p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align={isRTL ? "end" : "start"} className="w-56">
            <DropdownMenuItem data-testid="menu-item-profile" className={isRTL ? 'flex-row-reverse' : ''}>
              <UserCircle className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
              {t.app.profile}
            </DropdownMenuItem>
            <DropdownMenuItem data-testid="menu-item-settings" className={isRTL ? 'flex-row-reverse' : ''}>
              <Settings className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
              {t.nav.settings}
            </DropdownMenuItem>
            <DropdownMenuItem className={`text-destructive ${isRTL ? 'flex-row-reverse' : ''}`} data-testid="menu-item-logout">
              <LogOut className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
              {t.app.logout}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
