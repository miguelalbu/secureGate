import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lock, Unlock, AlertTriangle, Activity } from 'lucide-react';

type GateState = 'closed' | 'opening' | 'open' | 'closing';

interface GateStatusProps {
  gateState: GateState;
  onToggle: () => void;
  canControl: boolean;
}

export function GateStatus({ gateState, onToggle, canControl }: GateStatusProps) {
  const getStatusConfig = (state: GateState) => {
    switch (state) {
      case 'closed':
        return {
          icon: Lock,
          label: 'Fechado',
          color: 'bg-muted text-muted-foreground',
          description: 'Portão seguro e fechado'
        };
      case 'opening':
        return {
          icon: Activity,
          label: 'Abrindo',
          color: 'bg-warning text-warning-foreground',
          description: 'Portão em movimento...',
          animate: 'gate-opening'
        };
      case 'open':
        return {
          icon: Unlock,
          label: 'Aberto',
          color: 'bg-accent text-accent-foreground',
          description: 'Acesso liberado'
        };
      case 'closing':
        return {
          icon: Activity,
          label: 'Fechando',
          color: 'bg-warning text-warning-foreground',
          description: 'Portão em movimento...',
          animate: 'gate-closing'
        };
    }
  };

  const status = getStatusConfig(gateState);
  const StatusIcon = status.icon;

  return (
    <Card className="gradient-card shadow-card border-0">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Lock className="h-5 w-5 mr-2" />
          Status do Portão
        </CardTitle>
        <CardDescription>
          Monitoramento em tempo real
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Indicador Visual */}
        <div className="flex items-center justify-center p-8">
          <div className={`
            relative flex items-center justify-center w-24 h-24 rounded-full 
            ${status.color} 
            ${status.animate ? status.animate : ''}
            transition-smooth
          `}>
            <StatusIcon className="h-12 w-12" />
            {(gateState === 'opening' || gateState === 'closing') && (
              <div className="absolute inset-0 rounded-full border-4 border-warning animate-pulse" />
            )}
          </div>
        </div>

        {/* Status Info */}
        <div className="text-center space-y-2">
          <Badge 
            variant="secondary" 
            className={`${status.color} px-4 py-2 text-sm font-medium`}
          >
            {status.label}
          </Badge>
          <p className="text-sm text-muted-foreground">
            {status.description}
          </p>
        </div>

        {/* Controles */}
        {canControl && (
          <div className="space-y-3">
            <Button 
              onClick={onToggle}
              disabled={gateState === 'opening' || gateState === 'closing'}
              variant={gateState === 'closed' ? 'security' : 'outline'}
              className="w-full"
            >
              {gateState === 'closed' ? (
                <>
                  <Unlock className="h-4 w-4 mr-2" />
                  Abrir Portão
                </>
              ) : gateState === 'open' ? (
                <>
                  <Lock className="h-4 w-4 mr-2" />
                  Fechar Portão
                </>
              ) : (
                <>
                  <Activity className="h-4 w-4 mr-2 animate-spin" />
                  Aguarde...
                </>
              )}
            </Button>
            
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <AlertTriangle className="h-3 w-3" />
              <span>Controle manual disponível apenas para administradores</span>
            </div>
          </div>
        )}

        {!canControl && (
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              O portão abre automaticamente quando uma placa autorizada é detectada
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}