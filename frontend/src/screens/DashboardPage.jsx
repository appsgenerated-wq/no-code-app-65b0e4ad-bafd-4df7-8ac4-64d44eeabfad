import React, { useState, useEffect, useCallback } from 'react';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newItem, setNewItem] = useState({ title: '', description: '', price: '' });

  const fetchRestaurants = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await manifest.from('Restaurant').find({ include: ['owner'] });
      setRestaurants(response.data);
    } catch (err) {
      setError('Failed to fetch restaurants.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [manifest]);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  const handleSelectRestaurant = async (restaurant) => {
    setSelectedRestaurant(restaurant);
    setMenuItems([]);
    try {
      const response = await manifest.from('MenuItem').find({ filter: { restaurantId: restaurant.id } });
      setMenuItems(response.data);
    } catch (err) {
      setError('Failed to fetch menu items.');
      console.error(err);
    }
  };

  const handleCreateMenuItem = async (e) => {
    e.preventDefault();
    if (!selectedRestaurant) return;

    try {
      const createdItem = await manifest.from('MenuItem').create({ 
        ...newItem,
        price: parseFloat(newItem.price),
        restaurantId: selectedRestaurant.id 
      });
      setMenuItems([...menuItems, createdItem]);
      setNewItem({ title: '', description: '', price: '' });
    } catch (err) {
      setError('Failed to create menu item.');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FoodApp Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user.name} ({user.role})!</p>
          </div>
          <div>
            <a href="/admin" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mr-3">
              Admin Panel
            </a>
            <button
              onClick={onLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Restaurants List */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Restaurants</h2>
              {isLoading ? (
                <p>Loading restaurants...</p>
              ) : (
                <ul className="space-y-2">
                  {restaurants.map(restaurant => (
                    <li key={restaurant.id}>
                      <button onClick={() => handleSelectRestaurant(restaurant)} className={`w-full text-left p-3 rounded-md transition-colors ${selectedRestaurant?.id === restaurant.id ? 'bg-indigo-100 text-indigo-800 font-semibold' : 'hover:bg-gray-50'}`}>
                        <p className="font-medium">{restaurant.title}</p>
                        <p className="text-sm text-gray-500">{restaurant.address}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Menu Items and Forms */}
          <div className="md:col-span-2">
            {selectedRestaurant ? (
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold">{selectedRestaurant.title}</h2>
                <p className="text-gray-600 mb-6">Owned by: {selectedRestaurant.owner?.name || 'N/A'}</p>

                {/* Add Menu Item Form (for owner) */}
                {user.id === selectedRestaurant.ownerId && (
                  <div className="bg-gray-50 p-4 rounded-lg border mb-6">
                    <h3 className="text-lg font-semibold mb-3">Add a New Menu Item</h3>
                    <form onSubmit={handleCreateMenuItem} className="space-y-4">
                      <input type="text" placeholder="Item Name" value={newItem.title} onChange={e => setNewItem({...newItem, title: e.target.value})} required className="w-full p-2 border rounded-md" />
                      <textarea placeholder="Description" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} className="w-full p-2 border rounded-md" />
                      <input type="number" placeholder="Price (USD)" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} required step="0.01" min="0" className="w-full p-2 border rounded-md" />
                      <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Add Item</button>
                    </form>
                  </div>
                )}

                {/* Menu Item List */}
                <h3 className="text-xl font-semibold mb-4">Menu</h3>
                {menuItems.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {menuItems.map(item => (
                      <div key={item.id} className="border rounded-lg p-4 bg-white">
                        <h4 className="font-semibold text-lg">{item.title}</h4>
                        <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                        <p className="text-green-600 font-bold text-right">${item.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No menu items found for this restaurant.</p>
                )}
              </div>
            ) : (
              <div className="bg-white p-10 rounded-lg shadow text-center">
                <h2 className="text-xl font-semibold text-gray-700">Select a restaurant</h2>
                <p className="text-gray-500 mt-2">Choose a restaurant from the list to view its menu.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
