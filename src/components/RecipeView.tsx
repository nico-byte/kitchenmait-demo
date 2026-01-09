import { useState } from 'react';
import { Clock, Users, Sparkles, AlertCircle, ChevronDown, ChevronUp, ShoppingCart } from 'lucide-react';
import { useAppContext } from './AppContext';

interface Recipe {
  id: string;
  name: string;
  description: string;
  prepTime: number;
  servings: number;
  difficulty: 'Einfach' | 'Mittel' | 'Schwer';
  ingredients: { name: string; amount: string; inStock: boolean; expiryDays?: number }[];
  instructions: string[];
  tags: string[];
  zeroWasteScore?: number;
  missingIngredients: number;
}

const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Tomaten-Hackfleisch-Pfanne',
    description: 'Schnelles Gericht mit ablaufenden Zutaten',
    prepTime: 25,
    servings: 4,
    difficulty: 'Einfach',
    ingredients: [
      { name: 'Hackfleisch', amount: '500g', inStock: true, expiryDays: 1 },
      { name: 'Tomaten', amount: '5 Stück', inStock: true, expiryDays: 1 },
      { name: 'Zwiebeln', amount: '2 Stück', inStock: false },
      { name: 'Paprika', amount: '2 Stück', inStock: true, expiryDays: 5 },
      { name: 'Reis', amount: '200g', inStock: true },
    ],
    instructions: [
      'Hackfleisch in einer Pfanne anbraten',
      'Zwiebeln und Paprika klein schneiden und hinzufügen',
      'Tomaten würfeln und unterrühren',
      'Mit Gewürzen abschmecken und köcheln lassen',
      'Mit Reis servieren',
    ],
    tags: ['Zero-Waste', 'Schnell', 'Familienfreundlich'],
    zeroWasteScore: 95,
    missingIngredients: 1,
  },
  {
    id: '2',
    name: 'Joghurt-Pancakes',
    description: 'Perfekt für ablaufenden Joghurt',
    prepTime: 15,
    servings: 2,
    difficulty: 'Einfach',
    ingredients: [
      { name: 'Joghurt', amount: '200g', inStock: true, expiryDays: 3 },
      { name: 'Eier', amount: '2 Stück', inStock: true, expiryDays: 6 },
      { name: 'Mehl', amount: '150g', inStock: false },
      { name: 'Zucker', amount: '2 EL', inStock: false },
      { name: 'Backpulver', amount: '1 TL', inStock: false },
    ],
    instructions: [
      'Joghurt, Eier und Zucker vermengen',
      'Mehl und Backpulver unterrühren',
      'Teig in einer Pfanne portionsweise ausbacken',
      'Mit frischem Obst servieren',
    ],
    tags: ['Zero-Waste', 'Frühstück', 'Vegetarisch'],
    zeroWasteScore: 88,
    missingIngredients: 3,
  },
  {
    id: '3',
    name: 'Karottensuppe',
    description: 'Wärmende Suppe für die kalte Jahreszeit',
    prepTime: 35,
    servings: 4,
    difficulty: 'Einfach',
    ingredients: [
      { name: 'Karotten', amount: '500g', inStock: false },
      { name: 'Zwiebeln', amount: '2 Stück', inStock: false },
      { name: 'Gemüsebrühe', amount: '1L', inStock: false },
      { name: 'Ingwer', amount: '1 Stück', inStock: false },
      { name: 'Sahne', amount: '100ml', inStock: false },
    ],
    instructions: [
      'Karotten schälen und würfeln',
      'Zwiebeln und Ingwer fein hacken',
      'Alles in Gemüsebrühe weich kochen',
      'Pürieren und mit Sahne verfeinern',
      'Mit Gewürzen abschmecken',
    ],
    tags: ['Vegan-Option', 'Gesund', 'Meal Prep'],
    missingIngredients: 5,
  },
  {
    id: '4',
    name: 'Paprika-Eier-Pfanne',
    description: 'Proteinreiches Frühstück oder Abendessen',
    prepTime: 20,
    servings: 2,
    difficulty: 'Einfach',
    ingredients: [
      { name: 'Paprika', amount: '3 Stück', inStock: true, expiryDays: 5 },
      { name: 'Eier', amount: '4 Stück', inStock: true, expiryDays: 6 },
      { name: 'Tomaten', amount: '2 Stück', inStock: true, expiryDays: 1 },
      { name: 'Feta', amount: '100g', inStock: false },
    ],
    instructions: [
      'Paprika in Streifen schneiden und anbraten',
      'Tomaten würfeln und hinzufügen',
      'Eier darüber aufschlagen',
      'Mit Deckel garen bis Eier gestockt sind',
      'Mit Feta bestreuen',
    ],
    tags: ['Protein', 'Low Carb', 'Vegetarisch'],
    zeroWasteScore: 75,
    missingIngredients: 1,
  },
];

export function RecipeView() {
  const { addToShoppingList } = useAppContext();
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'zero-waste'>('all');

  const filteredRecipes = filterMode === 'zero-waste' 
    ? mockRecipes.filter(r => r.zeroWasteScore && r.zeroWasteScore > 70).sort((a, b) => (b.zeroWasteScore || 0) - (a.zeroWasteScore || 0))
    : mockRecipes;

  const addRecipeToShoppingList = (recipe: Recipe) => {
    const missingIngredients = recipe.ingredients
      .filter(ingredient => !ingredient.inStock)
      .map(ingredient => ({
        id: `recipe-${recipe.id}-${ingredient.name}-${Date.now()}`,
        name: ingredient.name,
        category: 'Rezeptzutaten',
        quantity: parseFloat(ingredient.amount) || 1,
        unit: ingredient.amount.replace(/[0-9.,\s]/g, '') || 'Stück',
        checked: false,
        suggestedBy: 'recipe' as const,
        recipeSource: recipe.name,
      }));

    addToShoppingList(missingIngredients);
    
    // Show success feedback
    alert(`${missingIngredients.length} Zutaten von "${recipe.name}" zur Einkaufsliste hinzugefügt!`);
  };

  return (
    <div className="space-y-6">
      {/* Zero-Waste Priority Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-green-900">Zero-Waste Rezeptgenerator</h3>
            <p className="text-sm text-green-700 mt-1">
              KI-priorisierte Rezepte basierend auf ablaufenden Produkten: Hackfleisch (1 Tag), Tomaten (1 Tag), Milch (2 Tage)
            </p>
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => setFilterMode('all')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filterMode === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Alle Rezepte
        </button>
        <button
          onClick={() => setFilterMode('zero-waste')}
          className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
            filterMode === 'zero-waste'
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Zero-Waste Priorität
        </button>
      </div>

      {/* Recipe Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRecipes.map(recipe => (
          <div key={recipe.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            {/* Recipe Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900">{recipe.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{recipe.description}</p>
                </div>
                {recipe.zeroWasteScore && (
                  <div className="ml-3 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-sm font-bold text-green-700">{recipe.zeroWasteScore}%</span>
                    </div>
                    <span className="text-xs text-gray-600 mt-1">Zero-Waste</span>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {recipe.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{recipe.prepTime} Min</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{recipe.servings} Personen</span>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">
                  {recipe.difficulty}
                </span>
              </div>
            </div>

            {/* Ingredients Preview */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">Zutaten</h4>
                {recipe.missingIngredients > 0 && (
                  <span className="flex items-center gap-1 text-sm text-amber-600">
                    <AlertCircle className="w-4 h-4" />
                    {recipe.missingIngredients} fehlt
                  </span>
                )}
              </div>
              <div className="space-y-1">
                {recipe.ingredients.slice(0, 3).map((ingredient, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <div className={`w-2 h-2 rounded-full ${ingredient.inStock ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className={ingredient.inStock ? 'text-gray-900' : 'text-gray-500'}>
                      {ingredient.name} - {ingredient.amount}
                    </span>
                    {ingredient.expiryDays !== undefined && ingredient.expiryDays <= 3 && (
                      <span className="text-xs text-amber-600">({ingredient.expiryDays}T)</span>
                    )}
                  </div>
                ))}
                {recipe.ingredients.length > 3 && (
                  <button
                    onClick={() => setSelectedRecipe(selectedRecipe === recipe.id ? null : recipe.id)}
                    className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    {selectedRecipe === recipe.id ? (
                      <>Weniger anzeigen <ChevronUp className="w-4 h-4" /></>
                    ) : (
                      <>+{recipe.ingredients.length - 3} weitere <ChevronDown className="w-4 h-4" /></>
                    )}
                  </button>
                )}
              </div>

              {/* Expanded Ingredients */}
              {selectedRecipe === recipe.id && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="space-y-1">
                    {recipe.ingredients.slice(3).map((ingredient, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className={`w-2 h-2 rounded-full ${ingredient.inStock ? 'bg-green-500' : 'bg-gray-300'}`} />
                        <span className={ingredient.inStock ? 'text-gray-900' : 'text-gray-500'}>
                          {ingredient.name} - {ingredient.amount}
                        </span>
                        {ingredient.expiryDays !== undefined && ingredient.expiryDays <= 3 && (
                          <span className="text-xs text-amber-600">({ingredient.expiryDays}T)</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Instructions */}
                  <div className="mt-4">
                    <h4 className="font-medium text-gray-900 mb-2">Zubereitung</h4>
                    <ol className="space-y-2">
                      {recipe.instructions.map((step, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex gap-2">
                          <span className="font-medium text-gray-900">{idx + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex gap-2">
              {recipe.missingIngredients > 0 && (
                <button
                  onClick={() => addRecipeToShoppingList(recipe)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Zur Einkaufsliste</span>
                </button>
              )}
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                {recipe.missingIngredients === 0 ? 'Jetzt kochen' : 'Details'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Meal Plan Hint */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Wochenplanung</h3>
        <p className="text-sm text-blue-700">
          Plane deine Woche im Voraus: Ziehe Rezepte per Drag & Drop in deinen Wochenplan und alle Zutaten werden automatisch zur Einkaufsliste hinzugefügt.
        </p>
        <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
          Wochenplaner öffnen
        </button>
      </div>
    </div>
  );
}