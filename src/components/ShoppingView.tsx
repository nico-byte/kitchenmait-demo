import { useState } from 'react';
import { Plus, Sparkles, TrendingUp, Check, X } from 'lucide-react';
import { useAppContext } from './AppContext';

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

const aiSuggestions = [
  { name: 'Joghurt', reason: 'Wird alle 5 Tage gekauft', category: 'Milchprodukte', quantity: 4, unit: 'Becher' },
  { name: 'Käse', reason: 'Basisprodukt fehlt', category: 'Milchprodukte', quantity: 200, unit: 'g' },
  { name: 'Tomaten', reason: 'Bestand niedrig', category: 'Gemüse', quantity: 4, unit: 'Stück' },
];

export function ShoppingView() {
  const { shoppingList, toggleShoppingItem, removeShoppingItem, addToShoppingList } = useAppContext();
  const [suggestions, setSuggestions] = useState(aiSuggestions);

  const addSuggestion = (suggestion: typeof aiSuggestions[0]) => {
    const newItem = {
      id: `new-${Date.now()}`,
      name: suggestion.name,
      category: suggestion.category,
      quantity: suggestion.quantity,
      unit: suggestion.unit,
      checked: false,
      suggestedBy: 'ai' as const,
    };
    addToShoppingList([newItem]);
    setSuggestions(prev => prev.filter(s => s.name !== suggestion.name));
  };

  const dismissSuggestion = (name: string) => {
    setSuggestions(prev => prev.filter(s => s.name !== name));
  };

  const groupedItems = shoppingList.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof shoppingList>);

  const uncheckedCount = shoppingList.filter(item => !item.checked).length;
  const checkedCount = shoppingList.filter(item => item.checked).length;

  const getSuggestedByBadge = (suggestedBy: string, recipeSource?: string) => {
    if (suggestedBy === 'ai') {
      return <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full flex items-center gap-1"><Sparkles className="w-3 h-3" />KI</span>;
    }
    if (suggestedBy === 'recipe') {
      return <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{recipeSource}</span>;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* AI Suggestions Section */}
      {suggestions.length > 0 && (
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-purple-900">KI-Vorschläge basierend auf Ihrem Verbrauch</h3>
          </div>
          <div className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="bg-white rounded-lg p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-900">{suggestion.name}</span>
                    <span className="text-sm text-gray-600 whitespace-nowrap">({suggestion.quantity} {suggestion.unit})</span>
                  </div>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 flex-shrink-0" />
                    {suggestion.reason}
                  </p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => addSuggestion(suggestion)}
                    className="flex-1 sm:flex-initial px-3 py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                  >
                    Hinzufügen
                  </button>
                  <button
                    onClick={() => dismissSuggestion(suggestion.name)}
                    className="flex-1 sm:flex-initial px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                  >
                    Ignorieren
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Progress */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Einkaufsfortschritt</span>
          <span className="text-sm font-medium text-gray-900">
            {checkedCount} von {shoppingList.length} erledigt
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${shoppingList.length > 0 ? (checkedCount / shoppingList.length) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Add Item Button */}
      <button className="w-full sm:w-auto flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
        <Plus className="w-5 h-5" />
        <span>Artikel hinzufügen</span>
      </button>

      {/* Shopping List by Category */}
      <div className="space-y-4">
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category} className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">{category}</h3>
            <div className="space-y-2">
              {items.map(item => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    item.checked
                      ? 'bg-gray-50 border-gray-200'
                      : 'bg-white border-gray-300 hover:border-blue-300'
                  }`}
                >
                  <button
                    onClick={() => toggleShoppingItem(item.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      item.checked
                        ? 'bg-green-600 border-green-600'
                        : 'border-gray-300 hover:border-blue-600'
                    }`}
                  >
                    {item.checked && <Check className="w-4 h-4 text-white" />}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${item.checked ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {item.name}
                      </span>
                      {getSuggestedByBadge(item.suggestedBy, item.recipeSource)}
                    </div>
                    <span className="text-sm text-gray-600">
                      {item.quantity} {item.unit}
                    </span>
                  </div>

                  <button
                    onClick={() => removeShoppingItem(item.id)}
                    className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group"
                  >
                    <X className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Zusammenfassung</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Noch zu kaufen:</span>
            <span className="font-medium text-gray-900">{uncheckedCount} Artikel</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Bereits im Korb:</span>
            <span className="font-medium text-green-600">{checkedCount} Artikel</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
            <span className="text-gray-600">KI-Vorschläge verfügbar:</span>
            <span className="font-medium text-purple-600">{suggestions.length} Artikel</span>
          </div>
        </div>
      </div>
    </div>
  );
}