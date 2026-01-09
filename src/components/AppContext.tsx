import { createContext, useContext, useState, ReactNode } from 'react';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  expiryDate: string;
  status: 'fresh' | 'expiring-soon' | 'expired';
  location: string;
}

interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  checked: boolean;
  suggestedBy: 'user' | 'ai' | 'recipe';
  recipeSource?: string;
}

interface AppContextType {
  inventory: InventoryItem[];
  addInventoryItem: (item: InventoryItem) => void;
  shoppingList: ShoppingItem[];
  addToShoppingList: (items: ShoppingItem[]) => void;
  toggleShoppingItem: (id: string) => void;
  removeShoppingItem: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialInventory: InventoryItem[] = [
  { id: '1', name: 'Milch', category: 'Milchprodukte', quantity: 1, unit: 'L', expiryDate: '2026-01-11', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '2', name: 'Eier', category: 'Milchprodukte', quantity: 6, unit: 'Stück', expiryDate: '2026-01-15', status: 'fresh', location: 'Kühlschrank' },
  { id: '3', name: 'Tomaten', category: 'Gemüse', quantity: 5, unit: 'Stück', expiryDate: '2026-01-10', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '4', name: 'Joghurt', category: 'Milchprodukte', quantity: 4, unit: 'Becher', expiryDate: '2026-01-12', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '5', name: 'Hackfleisch', category: 'Fleisch', quantity: 500, unit: 'g', expiryDate: '2026-01-10', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '6', name: 'Paprika', category: 'Gemüse', quantity: 3, unit: 'Stück', expiryDate: '2026-01-14', status: 'fresh', location: 'Kühlschrank' },
  { id: '7', name: 'Reis', category: 'Vorräte', quantity: 2, unit: 'kg', expiryDate: '2027-06-01', status: 'fresh', location: 'Vorratsschrank' },
  { id: '8', name: 'Nudeln', category: 'Vorräte', quantity: 500, unit: 'g', expiryDate: '2027-03-15', status: 'fresh', location: 'Vorratsschrank' },
];

const initialShoppingList: ShoppingItem[] = [
  { id: '1', name: 'Milch', category: 'Milchprodukte', quantity: 2, unit: 'L', checked: false, suggestedBy: 'ai' },
  { id: '2', name: 'Brot', category: 'Backwaren', quantity: 1, unit: 'Stück', checked: false, suggestedBy: 'ai' },
  { id: '3', name: 'Äpfel', category: 'Obst', quantity: 6, unit: 'Stück', checked: false, suggestedBy: 'user' },
  { id: '7', name: 'Butter', category: 'Milchprodukte', quantity: 250, unit: 'g', checked: true, suggestedBy: 'user' },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(initialShoppingList);

  const addInventoryItem = (item: InventoryItem) => {
    setInventory(prev => [...prev, item]);
  };

  const addToShoppingList = (items: ShoppingItem[]) => {
    setShoppingList(prev => {
      const newItems = items.filter(newItem => 
        !prev.some(existingItem => existingItem.name.toLowerCase() === newItem.name.toLowerCase())
      );
      return [...prev, ...newItems];
    });
  };

  const toggleShoppingItem = (id: string) => {
    setShoppingList(prev => 
      prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item)
    );
  };

  const removeShoppingItem = (id: string) => {
    setShoppingList(prev => prev.filter(item => item.id !== id));
  };

  return (
    <AppContext.Provider value={{
      inventory,
      addInventoryItem,
      shoppingList,
      addToShoppingList,
      toggleShoppingItem,
      removeShoppingItem,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
