import { useState } from 'react';
import { InventoryView } from './components/InventoryView';
import { ShoppingView } from './components/ShoppingView';
import { RecipeView } from './components/RecipeView';
import { AppProvider } from './components/AppContext';
import { Package, ShoppingCart, ChefHat } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'shopping' | 'recipes'>('inventory');

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold text-gray-900">Kitchenmait</h1>
            <p className="text-sm text-gray-600">Intelligente Küchenverwaltung mit Zero-Waste</p>
          </div>
        </header>

        {/* Tab Navigation */}
        <nav className="bg-white border-b border-gray-200 sticky top-[76px] z-10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab('inventory')}
                className={`flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-3 border-b-2 transition-colors flex-1 sm:flex-initial ${
                  activeTab === 'inventory'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Package className="w-5 h-5" />
                <span className="text-sm sm:text-base">Inventar</span>
              </button>
              <button
                onClick={() => setActiveTab('shopping')}
                className={`flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-3 border-b-2 transition-colors flex-1 sm:flex-initial ${
                  activeTab === 'shopping'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="text-sm sm:text-base">Einkaufsliste</span>
              </button>
              <button
                onClick={() => setActiveTab('recipes')}
                className={`flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-3 border-b-2 transition-colors flex-1 sm:flex-initial ${
                  activeTab === 'recipes'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <ChefHat className="w-5 h-5" />
                <span className="text-sm sm:text-base">Rezepte</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-6">
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab === 'shopping' && <ShoppingView />}
          {activeTab === 'recipes' && <RecipeView />}
        </main>
      </div>
    </AppProvider>
  );
}