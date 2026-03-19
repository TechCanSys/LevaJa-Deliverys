import { useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { 
  Package, 
  History, 
  Settings, 
  LogOut, 
  Menu, 
  Plus,
  MapPin,
  Clock,
  ArrowLeft,
  CheckCircle2,
  Phone,
  User,
  CreditCard,
  Map as MapIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

// Mock data to match dashboard
const MOCK_ORDERS = [
  { 
    id: "LJ-9238", 
    date: "15 Mai, 14:30", 
    status: "Em Trânsito", 
    total: "250 MT", 
    item: "Pão, Leite e Manteiga", 
    from: "Centro de Distribuição LevaJa",
    to: "Bairro Central, Rua A",
    receiver: "Maria Silva",
    contact: "84 123 4567",
    distance: "5.2 km",
    payment: "M-Pesa",
    freight: "100 MT",
    productValue: "150 MT"
  },
  { 
    id: "LJ-8142", 
    date: "12 Mai, 09:15", 
    status: "Entregue", 
    total: "150 MT", 
    item: "Documentos", 
    from: "Centro de Distribuição LevaJa",
    to: "Av. Eduardo Mondlane",
    receiver: "João Pedro",
    contact: "82 987 6543",
    distance: "2.1 km",
    payment: "E-Mola",
    freight: "50 MT",
    productValue: "100 MT"
  },
  { 
    id: "LJ-7931", 
    date: "05 Mai, 18:45", 
    status: "Entregue", 
    total: "450 MT", 
    item: "Marmita", 
    from: "Centro de Distribuição LevaJa",
    to: "Bairro Triunfo",
    receiver: "Ana Bela",
    contact: "87 555 4444",
    distance: "12.4 km",
    payment: "Numerário",
    freight: "200 MT",
    productValue: "250 MT"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Entregue": return "bg-green-100 text-green-800 border-green-200";
    case "Em Trânsito": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Pendente": return "bg-amber-100 text-amber-800 border-amber-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function OrderDetails() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Find the order or mock one if not found
  const initialOrder = MOCK_ORDERS.find(o => o.id === id) || {
    id: id || "LJ-0000",
    date: "Hoje, 10:00",
    status: "Pendente",
    total: "--- MT",
    item: "Pedido Desconhecido",
    from: "---",
    to: "---",
    receiver: "---",
    contact: "---",
    distance: "---",
    payment: "---",
    freight: "---",
    productValue: "---"
  };

  const [order, setOrder] = useState(initialOrder);

  const handleMarkAsReceived = () => {
    setOrder({ ...order, status: "Entregue" });
  };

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
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
          <Menu className="w-6 h-6" />
        </button>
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
      <main className="flex-1 p-4 md:p-8 max-w-4xl w-full">
        
        <div className="mb-6 flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => setLocation('/dashboard')} className="rounded-xl shadow-sm">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold flex items-center gap-3">
              Pedido {order.id}
            </h1>
            <p className="text-muted-foreground text-sm flex items-center gap-2">
              <Clock className="w-4 h-4" /> Solicitado em {order.date}
            </p>
          </div>
          <div className="ml-auto">
             <Badge variant="outline" className={`${getStatusColor(order.status)} px-3 py-1.5 text-sm rounded-full font-bold shadow-sm`}>
               {order.status}
             </Badge>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Tracking Map placeholder */}
            <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
              <div className="h-48 bg-muted relative flex items-center justify-center">
                <MapIcon className="w-16 h-16 text-muted-foreground/30 absolute" />
                {order.status === 'Em Trânsito' && (
                  <div className="absolute inset-0 bg-blue-500/10 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-white p-3 rounded-2xl shadow-lg font-bold text-sm text-blue-600 flex items-center gap-2 animate-pulse">
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div> Estafeta a caminho
                    </div>
                  </div>
                )}
                {order.status === 'Entregue' && (
                  <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-white p-3 rounded-2xl shadow-lg font-bold text-sm text-green-600 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Entregue com sucesso
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6">
                 <div className="relative pl-8 space-y-6 before:absolute before:inset-y-2 before:left-3 before:w-0.5 before:bg-border">
                    <div className="relative">
                      <div className="absolute -left-9 w-6 h-6 rounded-full border-4 border-card bg-primary z-10 shadow-sm"></div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">ORIGEM</p>
                      <p className="font-medium">{order.from}</p>
                    </div>
                    <div className="relative">
                      <div className={`absolute -left-9 w-6 h-6 rounded-full border-4 border-card z-10 shadow-sm ${order.status === 'Entregue' ? 'bg-green-500' : 'bg-muted-foreground/30'}`}></div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">DESTINO</p>
                      <p className="font-medium">{order.to}</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="bg-card border rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" /> Detalhes da Encomenda
              </h3>
              <div className="bg-muted/30 p-4 rounded-2xl">
                <p className="font-medium">{order.item}</p>
              </div>
            </div>

          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            
            {order.status === 'Em Trânsito' && (
              <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-2 text-primary">Recebeu sua encomenda?</h3>
                <p className="text-sm text-muted-foreground mb-4">Confirme o recebimento para finalizarmos o pedido e liberar o estafeta.</p>
                <Button className="w-full font-bold shadow-md bg-green-600 hover:bg-green-700 h-12" onClick={handleMarkAsReceived}>
                  <CheckCircle2 className="w-5 h-5 mr-2" /> Confirmar Recebimento
                </Button>
              </div>
            )}

            {/* Receiver */}
            <div className="bg-card border rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-base mb-4 flex items-center gap-2 text-muted-foreground">
                <User className="w-4 h-4" /> Recebedor
              </h3>
              <div className="space-y-3">
                <p className="font-bold">{order.receiver}</p>
                <p className="text-sm flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" /> {order.contact}
                </p>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="bg-card border rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-base mb-4 flex items-center gap-2 text-muted-foreground">
                <CreditCard className="w-4 h-4" /> Resumo
              </h3>
              <div className="space-y-3 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Valor Estimado</span>
                  <span>{order.productValue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxa de Entrega ({order.distance})</span>
                  <span>{order.freight}</span>
                </div>
                <div className="flex justify-between pt-3 border-t">
                  <span className="font-bold">Total a Pagar</span>
                  <span className="font-bold text-lg text-primary">{order.total}</span>
                </div>
              </div>
              <div className="bg-muted p-3 rounded-xl flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                  {order.payment === 'M-Pesa' && <span className="text-green-600 font-bold text-xs">MP</span>}
                  {order.payment === 'E-Mola' && <span className="text-red-600 font-bold text-xs">EM</span>}
                  {order.payment === 'Numerário' && <CreditCard className="w-4 h-4 text-slate-600" />}
                </div>
                <span className="font-medium">Pago via {order.payment}</span>
              </div>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}