import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  User, 
  Settings as SettingsIcon, 
  Lock, 
  Bell, 
  Shield, 
  CreditCard,
  LogOut,
  Package,
  Menu,
  Save,
  MapPin,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Settings() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-card border-b sticky top-0 z-20">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">LevaJa</span>
          </div>
        </Link>
        <div className="flex items-center gap-2">
           <Button variant="ghost" size="icon" onClick={() => setLocation('/')} className="text-red-600 hover:text-red-700 hover:bg-red-50" title="Sair">
             <LogOut className="h-5 w-5" />
           </Button>
           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
             <Menu className="w-6 h-6" />
           </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-30 h-screen w-64 bg-card border-r flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <Link href="/">
          <div className="p-6 hidden md:flex items-center gap-2 mb-6 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">LevaJa</span>
          </div>
        </Link>

        <div className="px-4 py-6 md:py-0 border-b md:border-b-0 mb-4">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary/10 text-primary font-bold">JS</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-bold text-sm">João Silva</p>
              <p className="text-xs text-muted-foreground">Cliente</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <Button variant="ghost" className="w-full justify-start font-medium" onClick={() => setLocation('/dashboard')}>
            <Package className="mr-2 h-4 w-4 text-muted-foreground" /> Painel
          </Button>
          <Button variant="secondary" className="w-full justify-start font-medium bg-primary/10 text-primary hover:bg-primary/20">
            <SettingsIcon className="mr-2 h-4 w-4" /> Configurações
          </Button>
        </nav>

        <div className="p-4 border-t mt-auto">
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => {
            if(window.confirm('Tem certeza que deseja sair?')) {
              setLocation('/');
            }
          }}>
            <LogOut className="mr-2 h-4 w-4" /> Sair
          </Button>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 max-w-4xl w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold">Configurações</h1>
          <p className="text-muted-foreground">Gerencie suas informações pessoais e preferências da conta.</p>
        </div>

        <div className="bg-card border rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
          
          <div className="w-full md:w-64 bg-muted/30 border-r md:min-h-[500px] p-4 flex flex-col gap-2">
            <Button 
              variant={activeTab === 'profile' ? 'default' : 'ghost'} 
              className="justify-start"
              onClick={() => setActiveTab('profile')}
            >
              <User className="mr-2 h-4 w-4" /> Perfil
            </Button>
            <Button 
              variant={activeTab === 'security' ? 'default' : 'ghost'} 
              className="justify-start"
              onClick={() => setActiveTab('security')}
            >
              <Lock className="mr-2 h-4 w-4" /> Segurança
            </Button>
            <Button 
              variant={activeTab === 'notifications' ? 'default' : 'ghost'} 
              className="justify-start"
              onClick={() => setActiveTab('notifications')}
            >
              <Bell className="mr-2 h-4 w-4" /> Notificações
            </Button>
            <Button 
              variant={activeTab === 'billing' ? 'default' : 'ghost'} 
              className="justify-start"
              onClick={() => setActiveTab('billing')}
            >
              <CreditCard className="mr-2 h-4 w-4" /> Métodos de Pagamento
            </Button>
          </div>

          <div className="flex-1 p-6 md:p-8">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-20 w-20">
                    <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">JS</AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">Alterar Foto</Button>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input id="name" defaultValue="João Silva" className="max-w-md rounded-xl" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" defaultValue="joao.silva@example.com" className="max-w-md rounded-xl" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Contacto Telefónico</Label>
                    <div className="relative max-w-md">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="phone" defaultValue="84 123 4567" className="pl-9 rounded-xl" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Endereço Padrão</Label>
                    <div className="relative max-w-md">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="address" defaultValue="Bairro Central, Rua A" className="pl-9 rounded-xl" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t mt-6">
                  <Button className="font-bold rounded-xl">
                    <Save className="w-4 h-4 mr-2" /> Salvar Alterações
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" /> Segurança da Conta
                </h3>
                
                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Senha Atual</Label>
                    <Input id="current-password" type="password" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">Nova Senha</Label>
                    <Input id="new-password" type="password" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirmar Nova Senha</Label>
                    <Input id="confirm-password" type="password" className="rounded-xl" />
                  </div>
                </div>

                <div className="pt-4 border-t mt-6">
                  <Button className="font-bold rounded-xl">Atualizar Senha</Button>
                </div>
              </div>
            )}

            {(activeTab === 'notifications' || activeTab === 'billing') && (
              <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                <SettingsIcon className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-medium">Funcionalidade em desenvolvimento.</p>
                <p className="text-sm">Em breve você poderá gerenciar estas opções aqui.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}