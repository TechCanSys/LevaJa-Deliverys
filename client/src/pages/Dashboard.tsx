import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Package, 
  History, 
  Settings, 
  LogOut, 
  Menu, 
  Plus,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronRight,
  MoreVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

// Mock data for order history
const MOCK_ORDERS = [
  { id: "LJ-9238", date: "15 Mai, 14:30", status: "Em Trânsito", total: "250 MT", item: "Pão, Leite e Manteiga", to: "Bairro Central, Rua A" },
  { id: "LJ-8142", date: "12 Mai, 09:15", status: "Entregue", total: "150 MT", item: "Documentos", to: "Av. Eduardo Mondlane" },
  { id: "LJ-7931", date: "05 Mai, 18:45", status: "Entregue", total: "450 MT", item: "Marmita", to: "Bairro Triunfo" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Entregue": return "bg-green-100 text-green-800 border-green-200";
    case "Em Trânsito": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Pendente": return "bg-amber-100 text-amber-800 border-amber-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
          <Button variant="secondary" className="w-full justify-start font-medium bg-primary/10 text-primary hover:bg-primary/20" onClick={() => setLocation('/dashboard/new')}>
            <Plus className="mr-2 h-4 w-4" /> Novo Pedido
          </Button>
          <Button variant="ghost" className="w-full justify-start font-medium" onClick={() => setLocation('/dashboard')}>
            <History className="mr-2 h-4 w-4 text-muted-foreground" /> Histórico
          </Button>
          {/* Settings Tab / Configurações */}
          <Button variant="ghost" className="w-full justify-start font-medium" onClick={() => setLocation('/dashboard/settings')}>
            <Settings className="mr-2 h-4 w-4 text-muted-foreground" /> Configurações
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
      <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Painel</h1>
            <p className="text-muted-foreground">Bem-vindo de volta, gerencie seus pedidos aqui.</p>
          </div>
          
          <Button onClick={() => setLocation('/dashboard/new')} size="lg" className="font-bold rounded-xl shadow-sm w-full md:w-auto">
            <Plus className="mr-2 h-5 w-5" /> Fazer Novo Pedido
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-card p-6 rounded-3xl border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total de Pedidos</p>
              <p className="text-2xl font-bold">24</p>
            </div>
          </div>
          <div className="bg-card p-6 rounded-3xl border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Em Andamento</p>
              <p className="text-2xl font-bold">1</p>
            </div>
          </div>
          <div className="bg-card p-6 rounded-3xl border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Entregues</p>
              <p className="text-2xl font-bold">23</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <History className="w-5 h-5 text-primary" /> Histórico Recente
          </h2>
          
          <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
            <div className="divide-y">
              {MOCK_ORDERS.map((order) => (
                <div key={order.id} className="p-4 sm:p-6 hover:bg-muted/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Package className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold">{order.id}</span>
                        <Badge variant="outline" className={`${getStatusColor(order.status)} rounded-full`}>
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium mb-1">{order.item}</p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Para: {order.to}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {order.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 ml-14 sm:ml-0 border-t sm:border-t-0 pt-4 sm:pt-0 mt-2 sm:mt-0">
                    <span className="font-bold text-lg">{order.total}</span>
                    <Button variant="ghost" size="sm" className="text-primary -mr-2" onClick={() => setLocation(`/dashboard/order/${order.id}`)}>
                      Detalhes <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t bg-muted/10 text-center">
              <Button variant="ghost" className="w-full text-muted-foreground">
                Ver todo histórico
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}