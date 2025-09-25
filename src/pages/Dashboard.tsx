import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Car, 
  Users, 
  Activity, 
  Plus, 
  MoreVertical,
  Lock,
  Unlock,
  AlertTriangle
} from 'lucide-react';
import { PlateManagement } from '@/components/dashboard/PlateManagement';
import { UserManagement } from '@/components/dashboard/UserManagement';
import { GateStatus } from '@/components/dashboard/GateStatus';

type GateState = 'closed' | 'opening' | 'open' | 'closing';

export default function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [gateState, setGateState] = useState<GateState>('closed');
  const [plates, setPlates] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    // Carregar dados do localStorage
    const savedPlates = localStorage.getItem('plates');
    const savedUsers = localStorage.getItem('users');
    
    if (savedPlates) {
      setPlates(JSON.parse(savedPlates));
    }
    
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
  }, []);

  const stats = {
    totalPlates: plates.length,
    activePlates: plates.filter(p => p.active !== false).length,
    totalUsers: users.length,
    gateOperations: 127 // Simulado
  };

  const toggleGate = () => {
    if (gateState === 'closed') {
      setGateState('opening');
      setTimeout(() => setGateState('open'), 2000);
      setTimeout(() => setGateState('closing'), 5000);
      setTimeout(() => setGateState('closed'), 7000);
    }
  };

  const recentActivity = [
    { time: '14:32', action: 'Placa ABC-1234 acessou', type: 'success' },
    { time: '13:15', action: 'Nova placa DEF-5678 cadastrada', type: 'info' },
    { time: '12:48', action: 'Tentativa de acesso negada - XYZ-9999', type: 'warning' },
    { time: '11:23', action: 'Placa GHI-0123 acessou', type: 'success' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Cabeçalho */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">
            Bem-vindo, {user?.name}!
          </h1>
          <p className="text-muted-foreground">
            {user?.role === 'admin' 
              ? 'Painel administrativo do sistema SecureGate' 
              : 'Gerencie suas placas veiculares autorizadas'
            }
          </p>
        </div>

        {/* Navegação */}
        <div className="mb-8">
          <div className="flex space-x-1 p-1 bg-muted rounded-lg w-fit">
            {[
              { id: 'overview', label: 'Visão Geral', icon: Activity },
              { id: 'plates', label: 'Placas', icon: Car },
              ...(user?.role === 'admin' ? [{ id: 'users', label: 'Usuários', icon: Users }] : [])
            ].map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(tab.id)}
                className="transition-smooth"
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Conteúdo */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {/* Cards de Estatísticas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="gradient-card shadow-card border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total de Placas</CardTitle>
                  <Car className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalPlates}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.activePlates} ativas
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Usuários</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalUsers}</div>
                  <p className="text-xs text-muted-foreground">
                    Cadastrados no sistema
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Operações</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.gateOperations}</div>
                  <p className="text-xs text-muted-foreground">
                    Este mês
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Status</CardTitle>
                  <Shield className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">Online</div>
                  <p className="text-xs text-muted-foreground">
                    Sistema operacional
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Status do Portão e Atividade Recente */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Status do Portão */}
              <GateStatus 
                gateState={gateState} 
                onToggle={toggleGate}
                canControl={user?.role === 'admin'}
              />

              {/* Atividade Recente */}
              <Card className="gradient-card shadow-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Atividade Recente
                  </CardTitle>
                  <CardDescription>
                    Últimas ações no sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className={`h-2 w-2 rounded-full ${
                          activity.type === 'success' ? 'bg-accent' :
                          activity.type === 'warning' ? 'bg-warning' : 'bg-primary'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {activity.action}
                          </p>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {activity.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'plates' && (
          <PlateManagement plates={plates} setPlates={setPlates} />
        )}

        {activeTab === 'users' && user?.role === 'admin' && (
          <UserManagement users={users} setUsers={setUsers} />
        )}
      </div>
    </div>
  );
}