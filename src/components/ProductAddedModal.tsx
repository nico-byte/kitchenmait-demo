import { CheckCircle, X } from 'lucide-react';

interface ProductAddedModalProps {
  product: {
    name: string;
    category: string;
    quantity: number;
    unit: string;
    expiryDate: string;
    location: string;
  };
  onClose: () => void;
}

export function ProductAddedModal({ product, onClose }: ProductAddedModalProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Produkt hinzugefügt!</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-3 mb-6">
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-600">{product.category}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-gray-600">Menge</p>
              <p className="font-medium text-gray-900">{product.quantity} {product.unit}</p>
            </div>
            <div>
              <p className="text-gray-600">Standort</p>
              <p className="font-medium text-gray-900">{product.location}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600">Ablaufdatum</p>
              <p className="font-medium text-gray-900">{formatDate(product.expiryDate)}</p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Alles klar!
        </button>
      </div>
    </div>
  );
}
