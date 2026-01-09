import { useState } from 'react';
import { X, ScanLine, Loader2 } from 'lucide-react';

interface BarcodeScannerProps {
  onClose: () => void;
  onScan: (product: any) => void;
}

const mockProducts = [
  { name: 'Vollmilch 3,5%', category: 'Milchprodukte', quantity: 1, unit: 'L', expiryDate: 14, location: 'Kühlschrank' },
  { name: 'Frischkäse', category: 'Milchprodukte', quantity: 200, unit: 'g', expiryDate: 10, location: 'Kühlschrank' },
  { name: 'Hähnchenbrust', category: 'Fleisch', quantity: 400, unit: 'g', expiryDate: 3, location: 'Kühlschrank' },
  { name: 'Gurke', category: 'Gemüse', quantity: 1, unit: 'Stück', expiryDate: 7, location: 'Kühlschrank' },
  { name: 'Orangensaft', category: 'Getränke', quantity: 1, unit: 'L', expiryDate: 21, location: 'Kühlschrank' },
  { name: 'Schokolade', category: 'Süßigkeiten', quantity: 100, unit: 'g', expiryDate: 180, location: 'Vorratsschrank' },
  { name: 'Spaghetti', category: 'Vorräte', quantity: 500, unit: 'g', expiryDate: 730, location: 'Vorratsschrank' },
  { name: 'Olivenöl', category: 'Vorräte', quantity: 500, unit: 'ml', expiryDate: 365, location: 'Vorratsschrank' },
  { name: 'Erdbeeren', category: 'Obst', quantity: 250, unit: 'g', expiryDate: 4, location: 'Kühlschrank' },
  { name: 'Cheddar Käse', category: 'Milchprodukte', quantity: 200, unit: 'g', expiryDate: 21, location: 'Kühlschrank' },
];

export function BarcodeScanner({ onClose, onScan }: BarcodeScannerProps) {
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate barcode scanning delay
    setTimeout(() => {
      const randomProduct = mockProducts[Math.floor(Math.random() * mockProducts.length)];
      
      // Calculate expiry date
      const today = new Date('2026-01-09');
      const expiryDate = new Date(today);
      expiryDate.setDate(expiryDate.getDate() + randomProduct.expiryDate);
      
      const product = {
        id: `scanned-${Date.now()}`,
        name: randomProduct.name,
        category: randomProduct.category,
        quantity: randomProduct.quantity,
        unit: randomProduct.unit,
        expiryDate: expiryDate.toISOString().split('T')[0],
        status: randomProduct.expiryDate <= 3 ? 'expiring-soon' : 'fresh',
        location: randomProduct.location,
      };
      
      setIsScanning(false);
      onScan(product);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Barcode Scanner</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="mb-6">
          <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
            {isScanning ? (
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                <p className="text-sm text-gray-600">Scanne Produkt...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <ScanLine className="w-16 h-16 text-gray-400" />
                <p className="text-sm text-gray-600">Bereit zum Scannen</p>
              </div>
            )}
            
            {/* Scanner line animation */}
            {isScanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-1 bg-blue-600 animate-pulse" />
              </div>
            )}
          </div>

          <p className="text-sm text-gray-600 text-center">
            Richte die Kamera auf den Barcode des Produkts
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleScan}
            disabled={isScanning}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {isScanning ? 'Scanne...' : 'Barcode scannen (Demo)'}
          </button>
          
          <button
            onClick={onClose}
            className="w-full px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Abbrechen
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          Demo-Modus: Fügt ein zufälliges Produkt hinzu
        </p>
      </div>
    </div>
  );
}
