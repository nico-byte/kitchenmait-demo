import { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, Plus, Search, Calendar, Package, ScanLine } from 'lucide-react';
import { useAppContext } from './AppContext';
import { BarcodeScanner } from './BarcodeScanner';
import { ProductAddedModal } from './ProductAddedModal';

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

const mockInventory: InventoryItem[] = [
  { id: '1', name: 'Milch', category: 'Milchprodukte', quantity: 1, unit: 'L', expiryDate: '2026-01-11', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '2', name: 'Eier', category: 'Milchprodukte', quantity: 6, unit: 'Stück', expiryDate: '2026-01-15', status: 'fresh', location: 'Kühlschrank' },
  { id: '3', name: 'Tomaten', category: 'Gemüse', quantity: 5, unit: 'Stück', expiryDate: '2026-01-10', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '4', name: 'Joghurt', category: 'Milchprodukte', quantity: 4, unit: 'Becher', expiryDate: '2026-01-12', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '5', name: 'Hackfleisch', category: 'Fleisch', quantity: 500, unit: 'g', expiryDate: '2026-01-10', status: 'expiring-soon', location: 'Kühlschrank' },
  { id: '6', name: 'Paprika', category: 'Gemüse', quantity: 3, unit: 'Stück', expiryDate: '2026-01-14', status: 'fresh', location: 'Kühlschrank' },
  { id: '7', name: 'Reis', category: 'Vorräte', quantity: 2, unit: 'kg', expiryDate: '2027-06-01', status: 'fresh', location: 'Vorratsschrank' },
  { id: '8', name: 'Nudeln', category: 'Vorräte', quantity: 500, unit: 'g', expiryDate: '2027-03-15', status: 'fresh', location: 'Vorratsschrank' },
];

export function InventoryView() {
  const { inventory, addInventoryItem } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showScanner, setShowScanner] = useState(false);
  const [addedProduct, setAddedProduct] = useState<any>(null);

  const categories = ['all', ...Array.from(new Set(inventory.map(item => item.category)))];
  
  const expiringSoonCount = inventory.filter(item => item.status === 'expiring-soon').length;
  
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'fresh': return 'bg-green-100 text-green-800 border-green-200';
      case 'expiring-soon': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'expired': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date('2026-01-09');
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleScanProduct = (product: any) => {
    addInventoryItem(product);
    setAddedProduct(product);
  };

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      {expiringSoonCount > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
          <Bell className="w-5 h-5 text-amber-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-amber-900">Ablaufende Produkte</h3>
            <p className="text-sm text-amber-700">
              {expiringSoonCount} Produkte laufen in den nächsten 3 Tagen ab. 
              Schaue dir Zero-Waste Rezeptvorschläge an!
            </p>
          </div>
        </div>
      )}

      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Produkte suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button 
            onClick={() => setShowScanner(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex-1 sm:flex-initial"
          >
            <ScanLine className="w-5 h-5" />
            <span>Scannen</span>
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex-1 sm:flex-initial">
            <Plus className="w-5 h-5" />
            <span>Manuell</span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {category === 'all' ? 'Alle' : category}
          </button>
        ))}
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredInventory.map(item => {
          const daysLeft = getDaysUntilExpiry(item.expiryDate);
          return (
            <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(item.status)}`}>
                  {item.status === 'fresh' ? 'Frisch' : item.status === 'expiring-soon' ? 'Bald ablaufend' : 'Abgelaufen'}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Menge:</span>
                  <span className="font-medium text-gray-900">{item.quantity} {item.unit}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Standort:</span>
                  <span className="text-gray-900">{item.location}</span>
                </div>
                
                <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {daysLeft > 0 ? `Noch ${daysLeft} Tage` : daysLeft === 0 ? 'Heute' : `${Math.abs(daysLeft)} Tage überfällig`}
                  </span>
                </div>
              </div>

              {item.status === 'expiring-soon' && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium">
                    Rezepte finden →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Frische Produkte</p>
              <p className="text-xl font-semibold text-gray-900">
                {inventory.filter(i => i.status === 'fresh').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Bald ablaufend</p>
              <p className="text-xl font-semibold text-gray-900">{expiringSoonCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Gesamt Produkte</p>
              <p className="text-xl font-semibold text-gray-900">{inventory.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Barcode Scanner Modal */}
      {showScanner && (
        <BarcodeScanner 
          onClose={() => setShowScanner(false)}
          onScan={handleScanProduct}
        />
      )}

      {/* Product Added Modal */}
      {addedProduct && (
        <ProductAddedModal
          product={addedProduct}
          onClose={() => setAddedProduct(null)}
        />
      )}
    </div>
  );
}