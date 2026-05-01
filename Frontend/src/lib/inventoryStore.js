// src/lib/inventoryStore.js
import { INVENTORY_SEEDS } from './inventorySeeds.js';

function getHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
}

export async function getItems(category) {
  try {
    const res = await fetch(`/api/equipment/${category}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch equipment');
    const data = await res.json();

    // Map the database rows to the structure the frontend expects
    return data.map(dbItem => {
      
      // MAGIC CODE with Safety Check: Gagawin niyang "ID#001"
      const safeId = dbItem.unit_id ? dbItem.unit_id : 0; 
      const formattedId = "ID#" + String(safeId).padStart(3, '0');

      // Attempt to map an icon from local seeds
      const seedCat = INVENTORY_SEEDS[category] || INVENTORY_SEEDS['accessories'] || [];
      const dbModelLower = String(dbItem.model || '').toLowerCase();
      const matchedSeed = seedCat.find(s => {
        const sNameLower = String(s.name || '').toLowerCase();
        const sModelLower = String(s.info?.model || '').toLowerCase();
        return sNameLower.includes(dbModelLower) || dbModelLower.includes(sNameLower) ||
               sModelLower.includes(dbModelLower) || dbModelLower.includes(sModelLower);
      });
      const iconPath = matchedSeed ? (matchedSeed.icon.startsWith('/') ? matchedSeed.icon : '/' + matchedSeed.icon) : '';

      return {
        id: dbItem.unit_id,
        name: dbItem.model,
        sub: dbItem.brand,
        status: dbItem.status,
        icon: iconPath,
        info: {
          unitNo: formattedId,
          brand: dbItem.brand,
          model: dbItem.model,
          type: dbItem.type,
          purchased: dbItem.purchase_date,
          price: `₱${dbItem.daily_rental_rate > 0 ? dbItem.daily_rental_rate : dbItem.unit_cost} / day`
        },
        maintenance: [], // We will load this separately when an item is selected
        history: [] // Left blank as history comes from transactions
      };
    });
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function addInventoryItem(category, item) {
  try {
    const categoryMap = { cameras: 1, lenses: 2, accessories: 3, tripods: 4, printer: 5, addons: 6 };
    const payload = {
      category_id: categoryMap[category] || 1,
      brand: item.info?.brand || '',
      model: item.name || item.info?.name || '',
      type: item.info?.type || '',
      status: item.status || 'Available',
      date_purchased: item.info?.purchased || null,
      daily_rental_rate: item.info?.pricePerDay || 0
    };

    const res = await fetch(`/api/equipment`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Failed to add equipment');
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function updateInventoryItem(category, id, patch) {
  try {
    // If we're updating maintenance array locally, ignore it here, backend handles it
    if (patch.maintenance) return;

    const payload = {
      brand: patch.info?.brand,
      model: patch.name || patch.info?.name,
      type: patch.info?.type,
      status: patch.status,
      date_purchased: patch.info?.purchased,
      daily_rental_rate: patch.info?.pricePerDay
    };

    const res = await fetch(`/api/equipment/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Failed to update equipment');
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function deleteInventoryItem(category, id) {
  try {
    const res = await fetch(`/api/equipment/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete equipment');
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
}

// Maintenance specific calls
export async function getMaintenance(equipment_id) {
  try {
    const res = await fetch(`/api/maintenance/${equipment_id}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch maintenance');
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function addMaintenanceRecord(data) {
  try {
    const res = await fetch(`/api/maintenance`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to add maintenance record');
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function updateMaintenanceRecord(id, data) {
  try {
    const res = await fetch(`/api/maintenance/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to update maintenance record');
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function deleteMaintenanceRecord(id) {
  try {
    const res = await fetch(`/api/maintenance/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete maintenance record');
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
}

export async function getEquipmentHistory(equipment_id) {
  try {
    const res = await fetch(`/api/transactions/history/${equipment_id}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch equipment history');
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}

export function seedIfEmpty() { }