import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Car, Plus, MoreVertical, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

interface Plate {
  id: string;
  plate: string;
  owner: string;
  model: string;
  color: string;
  active: boolean;
  userId: string;
  createdAt: string;
}

interface PlateManagementProps {
  plates: Plate[];
  setPlates: (plates: Plate[]) => void;
}

export function PlateManagement({ plates, setPlates }: PlateManagementProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPlate, setEditingPlate] = useState<Plate | null>(null);
  const [formData, setFormData] = useState({
    plate: '',
    owner: '',
    model: '',
    color: ''
  });

  // Filtrar placas baseado no tipo de usuário
  const userPlates = user?.role === 'admin' 
    ? plates 
    : plates.filter(p => p.userId === user?.id);

  const resetForm = () => {
    setFormData({ plate: '', owner: '', model: '', color: '' });
    setEditingPlate(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.plate || !formData.owner || !formData.model) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha placa, proprietário e modelo.",
        variant: "destructive",
      });
      return;
    }

    // Validar formato da placa (AAA-0000 ou AAA0A00)
    const plateRegex = /^[A-Z]{3}[-]?[0-9][A-Z0-9][0-9]{2}$/;
    if (!plateRegex.test(formData.plate.toUpperCase().replace(/[-\s]/g, ''))) {
      toast({
        title: "Formato inválido",
        description: "Use o formato ABC-1234 ou ABC1D23.",
        variant: "destructive",
      });
      return;
    }

    const plateFormatted = formData.plate.toUpperCase().replace(/[-\s]/g, '');
    const plateWithHyphen = `${plateFormatted.slice(0, 3)}-${plateFormatted.slice(3)}`;

    if (editingPlate) {
      // Editar placa existente
      const updatedPlates = plates.map(p => 
        p.id === editingPlate.id 
          ? { ...p, ...formData, plate: plateWithHyphen }
          : p
      );
      setPlates(updatedPlates);
      localStorage.setItem('plates', JSON.stringify(updatedPlates));
      
      toast({
        title: "Placa atualizada",
        description: `Placa ${plateWithHyphen} foi atualizada com sucesso.`,
      });
    } else {
      // Verificar se placa já existe
      if (plates.some(p => p.plate === plateWithHyphen)) {
        toast({
          title: "Placa já cadastrada",
          description: "Esta placa já está registrada no sistema.",
          variant: "destructive",
        });
        return;
      }

      // Adicionar nova placa
      const newPlate: Plate = {
        id: Date.now().toString(),
        ...formData,
        plate: plateWithHyphen,
        active: true,
        userId: user?.id || '1',
        createdAt: new Date().toISOString()
      };

      const updatedPlates = [...plates, newPlate];
      setPlates(updatedPlates);
      localStorage.setItem('plates', JSON.stringify(updatedPlates));
      
      toast({
        title: "Placa cadastrada",
        description: `Placa ${plateWithHyphen} foi adicionada com sucesso.`,
      });
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (plate: Plate) => {
    setEditingPlate(plate);
    setFormData({
      plate: plate.plate,
      owner: plate.owner,
      model: plate.model,
      color: plate.color
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (plateId: string) => {
    const plate = plates.find(p => p.id === plateId);
    const updatedPlates = plates.filter(p => p.id !== plateId);
    setPlates(updatedPlates);
    localStorage.setItem('plates', JSON.stringify(updatedPlates));
    
    toast({
      title: "Placa removida",
      description: `Placa ${plate?.plate} foi removida do sistema.`,
    });
  };

  const togglePlateStatus = (plateId: string) => {
    const updatedPlates = plates.map(p => 
      p.id === plateId ? { ...p, active: !p.active } : p
    );
    setPlates(updatedPlates);
    localStorage.setItem('plates', JSON.stringify(updatedPlates));
    
    const plate = updatedPlates.find(p => p.id === plateId);
    toast({
      title: `Placa ${plate?.active ? 'ativada' : 'desativada'}`,
      description: `Placa ${plate?.plate} está agora ${plate?.active ? 'ativa' : 'inativa'}.`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Gerenciar Placas</h2>
          <p className="text-muted-foreground">
            {user?.role === 'admin' 
              ? 'Visualize e gerencie todas as placas do sistema' 
              : 'Gerencie suas placas veiculares autorizadas'
            }
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="hero" onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Nova Placa
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingPlate ? 'Editar Placa' : 'Nova Placa'}
              </DialogTitle>
              <DialogDescription>
                {editingPlate 
                  ? 'Edite as informações da placa veicular.' 
                  : 'Adicione uma nova placa veicular ao sistema.'
                }
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="plate">Placa *</Label>
                <Input
                  id="plate"
                  placeholder="ABC-1234 ou ABC1D23"
                  value={formData.plate}
                  onChange={(e) => setFormData({ ...formData, plate: e.target.value })}
                  className="uppercase"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="owner">Proprietário *</Label>
                <Input
                  id="owner"
                  placeholder="Nome do proprietário"
                  value={formData.owner}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="model">Modelo *</Label>
                <Input
                  id="model"
                  placeholder="Ex: Honda Civic 2020"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="color">Cor</Label>
                <Input
                  id="color"
                  placeholder="Ex: Preto, Branco, Prata"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
              </div>
              
              <div className="flex space-x-2 pt-4">
                <Button type="submit" variant="hero" className="flex-1">
                  {editingPlate ? 'Atualizar' : 'Cadastrar'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Lista de Placas */}
      <div className="grid gap-4">
        {userPlates.length === 0 ? (
          <Card className="gradient-card shadow-card border-0">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Car className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhuma placa cadastrada</h3>
              <p className="text-muted-foreground text-center mb-4">
                Adicione sua primeira placa veicular para começar a usar o sistema.
              </p>
              <Button variant="hero" onClick={() => setIsDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Cadastrar Placa
              </Button>
            </CardContent>
          </Card>
        ) : (
          userPlates.map((plate) => (
            <Card key={plate.id} className="gradient-card shadow-card border-0 hover:shadow-glow transition-smooth">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg gradient-primary">
                      <Car className="h-6 w-6 text-white" />
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{plate.plate}</h3>
                        <Badge 
                          variant={plate.active ? "default" : "secondary"}
                          className={plate.active ? "bg-accent" : ""}
                        >
                          {plate.active ? (
                            <>
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Ativa
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3 w-3 mr-1" />
                              Inativa
                            </>
                          )}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {plate.owner} • {plate.model}
                        {plate.color && ` • ${plate.color}`}
                      </p>
                      {user?.role === 'admin' && (
                        <p className="text-xs text-muted-foreground">
                          Cadastrada em {new Date(plate.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(plate)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => togglePlateStatus(plate.id)}>
                        {plate.active ? (
                          <>
                            <XCircle className="h-4 w-4 mr-2" />
                            Desativar
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Ativar
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDelete(plate.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}