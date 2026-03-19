import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { 
  Package, 
  MapPin, 
  Clock, 
  CreditCard,
  Banknote,
  ArrowLeft,
  Info,
  Map as MapIcon,
  Navigation,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Lazy loading leaflet since it needs browser env
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Fix leafet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// LevaJa origin coordinate (fixed)
const ORIGIN_COORD = [-15.138737, 39.291745] as [number, number];

// Calculate distance in km between two lat/lng points using Haversine formula
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; 
  return d;
}

// Map Click component to capture user location choice
function LocationMarker({ position, setPosition }: { position: L.LatLng | null, setPosition: (p: L.LatLng) => void }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>Local de entrega selecionado</Popup>
    </Marker>
  );
}


export default function NewOrder() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  
  // Form State
  const [receiverName, setReceiverName] = useState("");
  const [receiverContact, setReceiverContact] = useState("");
  const [description, setDescription] = useState("");
  const [productValue, setProductValue] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("emola");
  
  // Location State
  const [deliveryPos, setDeliveryPos] = useState<L.LatLng | null>(null);
  const [distance, setDistance] = useState<number>(0);
  const [freightCost, setFreightCost] = useState<number>(0);
  const [isLocating, setIsLocating] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  
  // Current time for display
  const now = new Date();
  const timeString = now.toLocaleString('pt-BR', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  // Calculate freight when location changes
  useEffect(() => {
    if (deliveryPos) {
      const dist = calculateDistance(
        ORIGIN_COORD[0], ORIGIN_COORD[1], 
        deliveryPos.lat, deliveryPos.lng
      );
      setDistance(dist);
      
      // Pricing logic based on requirements
      if (dist <= 3) {
        setFreightCost(50);
      } else if (dist <= 7) {
        setFreightCost(100);
      } else if (dist <= 15) {
        setFreightCost(200);
      } else {
        // Max distance exceeded - handle error or max cap
        setFreightCost(200); // Caps at 200 for this prototype
      }
    }
  }, [deliveryPos]);

  const handleGeolocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setDeliveryPos(new L.LatLng(position.coords.latitude, position.coords.longitude));
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location", error);
          alert("Não foi possível obter sua localização. Por favor, marque no mapa.");
          setIsLocating(false);
        }
      );
    } else {
      alert("Geolocalização não suportada no seu navegador.");
      setIsLocating(false);
    }
  };

  const totalValue = (parseFloat(productValue) || 0) + freightCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!deliveryPos) {
        alert("Por favor, selecione um local de entrega no mapa.");
        return;
      }
      if (distance > 15) {
         alert("O destino selecionado excede nossa área máxima de cobertura (15km).");
         return;
      }
      setStep(2);
    } else if (step === 2) {
      // Simulate API call and payment confirmation
      setStep(3);
      setTimeout(() => setOrderConfirmed(true), 1500);
    }
  };

  if (orderConfirmed) {
    return (
      <div className="min-h-screen bg-muted/20 flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card p-8 rounded-3xl border shadow-xl max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-2">Pedido Confirmado!</h2>
          <p className="text-muted-foreground mb-8">
            Seu pedido foi registrado com sucesso. Um estafeta será designado em breve.
          </p>
          <div className="bg-muted p-4 rounded-xl text-left mb-8 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Nº Pedido:</span> <span className="font-bold">LJ-{Math.floor(Math.random()*10000)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Total:</span> <span className="font-bold">{totalValue} MT</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Método:</span> <span className="font-bold capitalize">{paymentMethod}</span></div>
          </div>
          <Button className="w-full font-bold h-12 rounded-xl" onClick={() => setLocation('/dashboard')}>
            Acompanhar Pedido
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => step === 1 ? setLocation('/dashboard') : setStep(1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Link href="/">
            <span className="font-display font-bold text-lg cursor-pointer hover:opacity-80">LevaJa</span>
          </Link>
          <div className="w-10"></div> {/* Spacer */}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        
        {/* Progress Steps */}
        <div className="flex items-center mb-8 relative">
          <div className="absolute left-0 top-1/2 w-full h-1 bg-border -z-10 -translate-y-1/2 rounded-full"></div>
          <div className="absolute left-0 top-1/2 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-300" style={{ width: step === 2 ? '100%' : '50%' }}></div>
          
          <div className="flex justify-between w-full">
            <div className={`flex flex-col items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-card border-2'}`}>1</div>
              <span className="text-xs font-bold bg-muted/50 px-2 py-1 rounded-md">Detalhes</span>
            </div>
            <div className={`flex flex-col items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-card border-2'}`}>2</div>
              <span className="text-xs font-bold bg-muted/50 px-2 py-1 rounded-md">Pagamento</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {step === 1 && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-card p-6 rounded-3xl border shadow-sm">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" /> Data e Hora (Automático)
                </h3>
                <div className="bg-muted/50 p-4 rounded-xl font-medium text-sm text-muted-foreground capitalize">
                  {timeString}
                </div>
              </div>

              <div className="bg-card p-6 rounded-3xl border shadow-sm space-y-4">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Package className="w-5 h-5 text-primary" /> Sobre a Encomenda
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="desc">O que vamos entregar? (Ex: Quero pão)</Label>
                  <Textarea 
                    id="desc" 
                    placeholder="Descreva os itens do seu pedido..." 
                    className="resize-none rounded-xl" 
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="value">Valor Estimado do Produto (MT)</Label>
                  <div className="relative">
                    <Banknote className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="value" 
                      type="number" 
                      placeholder="100" 
                      className="pl-10 h-12 rounded-xl"
                      value={productValue}
                      onChange={(e) => setProductValue(e.target.value)}
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="bg-card p-6 rounded-3xl border shadow-sm space-y-4">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" /> Destino
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="receiver">Nome de quem recebe</Label>
                    <Input 
                      id="receiver" 
                      placeholder="Maria Silva" 
                      className="h-12 rounded-xl"
                      value={receiverName}
                      onChange={(e) => setReceiverName(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rcontact">Contacto de quem recebe</Label>
                    <Input 
                      id="rcontact" 
                      placeholder="8X XXX XXXX" 
                      className="h-12 rounded-xl"
                      value={receiverContact}
                      onChange={(e) => setReceiverContact(e.target.value)}
                      required 
                    />
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  <Label>Localização no Mapa</Label>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" className="w-full rounded-xl h-10" onClick={handleGeolocation} disabled={isLocating}>
                      <Navigation className="w-4 h-4 mr-2 text-primary" /> {isLocating ? "Obtendo..." : "Usar minha localização atual"}
                    </Button>
                  </div>
                  
                  <div className="h-64 rounded-xl overflow-hidden border-2 relative z-0">
                    <MapContainer 
                      center={ORIGIN_COORD} 
                      zoom={12} 
                      style={{ height: '100%', width: '100%' }}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      {/* Origin Marker */}
                      <Marker position={ORIGIN_COORD}>
                        <Popup>Centro LevaJa</Popup>
                      </Marker>
                      {/* Destination Picker */}
                      <LocationMarker position={deliveryPos} setPosition={setDeliveryPos} />
                    </MapContainer>
                    
                    {!deliveryPos && (
                      <div className="absolute inset-x-0 bottom-4 flex justify-center z-[1000] pointer-events-none">
                        <div className="bg-black/80 text-white text-xs px-4 py-2 rounded-full font-medium shadow-lg pointer-events-auto">
                          Toque no mapa para marcar o destino
                        </div>
                      </div>
                    )}
                  </div>

                  {deliveryPos && (
                    <div className={`p-4 rounded-xl border flex items-start gap-3 ${distance > 15 ? 'bg-red-50 border-red-200 text-red-800' : 'bg-primary/5 border-primary/20'}`}>
                      <Info className={`w-5 h-5 shrink-0 ${distance > 15 ? 'text-red-500' : 'text-primary'}`} />
                      <div className="text-sm">
                        <p className="font-bold mb-1">Cálculo de Rota</p>
                        <p>Distância estimada do nosso centro: <strong>{distance.toFixed(1)} km</strong></p>
                        {distance > 15 ? (
                          <p className="text-red-600 font-bold mt-1">Desculpe, o destino excede nossa área máxima de cobertura (15km).</p>
                        ) : (
                          <p>Valor do Frete aplicado: <strong>{freightCost} MT</strong></p>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button type="submit" size="lg" className="w-full md:w-auto font-bold h-14 px-8 rounded-xl shadow-md">
                  Continuar para Pagamento <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {step >= 2 && (
             <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="space-y-6"
           >
             <div className="bg-card p-6 rounded-3xl border shadow-sm">
                <h3 className="font-bold text-lg mb-4">Resumo do Pedido</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Valor dos Produtos:</span>
                    <span className="font-medium">{productValue || "0"} MT</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Custo de Entrega ({distance.toFixed(1)} km):</span>
                    <span className="font-medium">{freightCost} MT</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between items-center">
                    <span className="font-bold text-lg">Total a Pagar:</span>
                    <span className="font-extrabold text-2xl text-primary">{totalValue} MT</span>
                  </div>
                </div>
             </div>

             <div className="bg-card p-6 rounded-3xl border shadow-sm">
               <h3 className="font-bold text-lg mb-4">Método de Pagamento</h3>
               
               <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  <div className={`flex items-center space-x-3 border p-4 rounded-xl transition-colors cursor-pointer ${paymentMethod === 'emola' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:bg-muted/50'}`} onClick={() => setPaymentMethod('emola')}>
                    <RadioGroupItem value="emola" id="emola" />
                    <Label htmlFor="emola" className="flex-1 cursor-pointer font-bold text-red-600 flex items-center justify-between">
                      E-Mola Pagamento
                    </Label>
                  </div>
                  
                  <div className={`flex items-center space-x-3 border p-4 rounded-xl transition-colors cursor-pointer ${paymentMethod === 'mpesa' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:bg-muted/50'}`} onClick={() => setPaymentMethod('mpesa')}>
                    <RadioGroupItem value="mpesa" id="mpesa" />
                    <Label htmlFor="mpesa" className="flex-1 cursor-pointer font-bold text-green-600 flex items-center justify-between">
                      M-Pesa 
                    </Label>
                  </div>

                  <div className={`flex items-center space-x-3 border p-4 rounded-xl transition-colors cursor-pointer ${paymentMethod === 'cash' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:bg-muted/50'}`} onClick={() => setPaymentMethod('cash')}>
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash" className="flex-1 cursor-pointer font-medium flex items-center justify-between">
                      Numerário na Entrega
                      <Banknote className="w-5 h-5 text-slate-500" />
                    </Label>
                  </div>
                </RadioGroup>

                {/* Simulated Payment Instructions based on method */}
                {(paymentMethod === 'emola' || paymentMethod === 'mpesa') && (
                  <div className="mt-6 bg-muted p-4 rounded-xl text-sm border">
                    <p className="font-bold mb-2">Instruções para transferência:</p>
                    <ol className="list-decimal pl-4 space-y-1 text-muted-foreground">
                      <li>Acesse o menu do {paymentMethod === 'emola' ? 'E-Mola (*898#)' : 'M-Pesa (*150#)'}</li>
                      <li>Selecione transferir dinheiro</li>
                      <li>Insira o número <strong>8X XXX XXXX</strong> (LevaJa)</li>
                      <li>Insira o valor de <strong>{totalValue} MT</strong></li>
                      <li>Confirme com seu PIN</li>
                    </ol>
                  </div>
                )}
             </div>

             <div className="pt-4 flex gap-4">
                {step === 3 && orderConfirmed ? (
                    <div className="w-full text-center py-4 text-primary font-bold animate-pulse">Processando...</div>
                ) : (
                  <Button type="submit" size="lg" className="w-full font-bold h-14 rounded-xl shadow-md bg-green-600 hover:bg-green-700">
                    Confirmar Pedido
                  </Button>
                )}
             </div>
           </motion.div>
          )}

        </form>
      </main>
    </div>
  );
}