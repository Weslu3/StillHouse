<template>
  <div class="dashboard-container">
    <div class="row responsive-row">
      
      <div class="left-col">
        <div class="card profile">
          <div style="display:flex; gap:12px; align-items:center">
            <div class="avatar">{{ userInitial }}</div>
            <div>
              <div class="username">{{ displayName }}</div>
              <div style="color:var(--muted); font-size:13px">Staff</div>
            </div>
          </div>
          <div>
            <button class="logout-btn" @click="handleLogout">Log Out</button>
          </div>
        </div>

        <div class="card">
          <div class="card-title" style="margin-bottom:8px">
            Inventory Overview
          </div>
          <div class="inventory-rows">
            <div class="inv-row">
              <div class="inv-left">{{ equipmentSummary.rental_count }}</div>
              <div class="inv-right">Rentals Completed</div>
            </div>
            <div class="inv-row">
              <div class="inv-left">{{ equipmentSummary.camera_count }}</div>
              <div class="inv-right">No. of Camera Units</div>
            </div>
            <div class="inv-row">
              <div class="inv-left">{{ equipmentSummary.lens_count }}</div>
              <div class="inv-right">No. of Lenses</div>
            </div>
            <div class="inv-row">
              <div class="inv-left">{{ equipmentSummary.tripod_count }}</div>
              <div class="inv-right">No. of Tripods</div>
            </div>
            <div class="inv-row">
              <div class="inv-left">{{ equipmentSummary.accessory_count }}</div>
              <div class="inv-right">No. of Accessories</div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title" style="margin-bottom:8px">
            Active Orders
          </div>
          <div style="display:flex; flex-direction:column; gap:12px">
            <div v-if="rentals.length === 0" style="color:var(--muted); font-size:13px">N/A</div>
            <div v-for="r in rentals.slice(0,3)" :key="r.unit" style="display:flex; justify-content:space-between; align-items:center">
              <div style="font-size:13px">{{ r.model }}</div>
              <div class="badge-unavail">Unavailable</div>
            </div>
          </div>
        </div>
      </div>

      <div class="right-col">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px">
            <div class="card-title" style="margin-bottom:10px">Equipment Availability</div>
          </div>

          <div class="avail-controls">
            <div class="select">
              <select v-model="selectedUnit">
                <option v-for="(eq, i) in equipmentList" :key="i" :value="eq">
                  {{ eq }}
                </option>
              </select>
            </div>
            <div class="date">
              <input class="global-input dashboard-date-override" type="date" v-model="selectedDate" />
            </div>
            <div class="btn-wrap">
              <button class="btn" @click="onCheck">Check</button>
            </div>
          </div>

          <div v-if="msg" style="margin-top:12px; color:#444">
            {{ msg }}
          </div>

          <div v-if="availabilityResults.length > 0" class="avail-results">
            <div v-for="u in availabilityResults" :key="u.unit" class="avail-item">
              <div style="display:flex; gap:12px; align-items:center">
                <div class="unit-pill">{{ u.unit }}</div>
                <div>
                  <div style="font-weight:700">{{ u.brand }} {{ u.model }}</div>
                  <div style="color:var(--muted); font-size:13px">{{ u.type }}</div>
                </div>
              </div>
              <div style="display:flex; gap:12px; align-items:center">
                <div :style="statusUI(u.status)">{{ u.status }}</div>
                <button class="details-btn" @click="openDetails(u)">Details</button>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px">
            <div class="card-title" style="margin-bottom:10px">Recent Rentals</div>
          </div>

          <div class="rental-header-row">
            <div class="rental-info-wrap">
              <div class="unit-header">Unit No.</div>
              <div class="model-text header-text">Model</div>
              <div class="renter-text header-text">Renter</div>
              <div class="status header-text">Status</div>
              <div class="balance-text header-text">Balance</div>
            </div>
            <div class="action-spacer"></div>
          </div>

          <div class="rentals">
            <div v-for="(r, idx) in rentals" :key="idx" class="rental-row">
              <div class="rental-info-wrap">
                <div class="unit-pill">{{ r.unit }}</div>
                <div class="model-text">{{ r.model }}</div>
                <div class="renter-text">{{ r.renter }}</div>
                <div class="status">
                  <div class="status-dot"></div>{{ r.status }}
                </div>
                <div class="balance-text">{{ r.balance }}</div>
              </div>
              <div>
                <button class="details-btn" @click="openDetailsByUnit(r.unit)">Details</button>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px">
            <div class="card-title" style="margin-bottom:0">Recent Transactions</div>
          </div>

          <div class="txns">
            <table class="table no-scroll-table">
              <thead>
                <tr>
                  <th style="width: 12%">Date</th>
                  <th style="width: 15%">Name</th>
                  <th style="width: 18%">Camera Model</th>
                  <th style="width: 12%">Add-Ons</th>
                  <th style="width: 20%">Daily Rental Fee</th>
                  <th style="width: 15%">Total Cost</th>
                  <th style="width: 13%">No. of Days</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(t, i) in transactions" :key="i">
                  <td>{{ t.date }}</td>
                  <td>{{ t.name }}</td>
                  <td>{{ t.model }}</td>
                  <td>{{ t.addOns }}</td>
                  <td>{{ t.daily }}</td>
                  <td>{{ t.total }}</td>
                  <td>{{ t.days }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  EQUIPMENT_LIST
} from '../data';

const router = useRouter();
const displayName = ref('User');
const equipmentList = EQUIPMENT_LIST;
const selectedUnit = ref(equipmentList[0].name);
const selectedDate = ref(new Date().toISOString().slice(0, 10));
const availabilityResults = ref([]);
const msg = ref('');
const rentals = ref([]);
const transactions = ref([]);
const equipmentSummary = ref({ camera_count: 0, accessory_count: 0, rental_count: 0 });
const allEquipment = ref([]);

const userInitial = computed(() => displayName.value.charAt(0).toUpperCase());

onMounted(async () => {
  const loggedInUser = localStorage.getItem('currentUser');
  if (loggedInUser) {
    displayName.value = loggedInUser;
  }
  
  try {
    const token = localStorage.getItem('token');
    
    // Fetch transaction data (table & active rentals)
    const txnsResponse = await fetch('/api/transactions/summary', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (txnsResponse.ok) {
      const data = await txnsResponse.json();
      transactions.value = data.transactions;
      rentals.value = data.rentals;
    }

    // Fetch equipment summary (left column numbers)
    const eqResponse = await fetch('/api/equipment/summary', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (eqResponse.ok) {
      const eqData = await eqResponse.json();
      equipmentSummary.value = eqData;
    }

    // Fetch all equipment for availability search
    const allEqResponse = await fetch('/api/equipment/all', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (allEqResponse.ok) {
      allEquipment.value = await allEqResponse.json();
    }
  } catch(error) {
    console.warn("Could not fetch data from API.", error);
  }
});

function handleLogout() {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('token');
  router.push('/login');
}

function onCheck() {
  const sel = selectedUnit.value.toLowerCase();
  const searchMatch = allEquipment.value.filter((u) => {
    const model = (u.model || '').toLowerCase();
    const type = (u.type || '').toLowerCase();
    
    const typeMap = {
      'cameras': 'body',
      'lenses': 'lens',
      'accessories': 'accessory',
      'tripods': 'tripod',
      'printer': 'printer',
      'addons': 'add-on'
    };

    return (
      (typeMap[sel] === type) ||
      (model && model.includes(sel)) ||
      (sel.includes(model)) ||
      (u.brand && sel.includes(u.brand.toLowerCase()))
    );
  });
  
  if (searchMatch.length === 0) {
    availabilityResults.value = [];
    msg.value = `No unit records found for "${selectedUnit.value}" on ${selectedDate.value}.`;
    return;
  }
  availabilityResults.value = searchMatch;
  msg.value = `Found ${searchMatch.length} unit(s) for "${selectedUnit.value}" on ${selectedDate.value}.`;
}

function openDetails(u) {
  if (window.__openUnitModal) window.__openUnitModal(u);
  else alert('Open modal not available');
}

function openDetailsByUnit(unitId) {
  const found = allEquipment.value.find((x) => x.unit_id === unitId);
  if (found) openDetails(found);
  else alert('Unit not found');
}

function statusUI(status) {
  return {
    padding: '6px 10px',
    borderRadius: '8px',
    background: status === 'Available' ? 'rgba(70,200,120,0.12)' : '#fff0f0',
    color: status === 'Available' ? '#2b8b3a' : '#cc3740',
    border: '1px solid rgba(0,0,0,0.04)'
  };
}
</script>

<style scoped>
.dashboard-container { width: 100%; padding: 0; }
.responsive-row { display: flex; flex-wrap: wrap; gap: 20px; width: 100%; align-items: flex-start; }
.left-col { flex: 0 0 360px; display: flex; flex-direction: column; gap: 18px; }
.right-col { flex: 1 1 500px; display: flex; flex-direction: column; gap: 8px; min-width: 300px; }

/* RENTAL TABLE STYLING */
.rental-header-row {
  display: flex;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
  margin-bottom: 8px;
}

.header-text {
  color: #888;
  font-size: 13px;
  font-weight: 500;
}

.unit-header { width: 50px; color: #888; font-size: 13px; font-weight: 500; }
.action-spacer { width: 80px; }

.rental-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid rgba(0,0,0,0.03);
}

.rental-info-wrap {
  display: flex;
  align-items: center;
  flex: 1;
  gap: 24px;
  overflow: hidden;
}

.model-text { width: 140px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.renter-text { flex: 1.5; min-width: 140px; white-space: nowrap; overflow: visible; text-overflow: initial; font-weight: 500; color: #334155;}
.balance-text { width: 70px; text-align: right; }
.status { display: flex; align-items: center; gap: 8px; width: 100px; }
.status-dot { width: 8px; height: 8px; background: #3b82f6; border-radius: 50%; }

/* Avail Controls */
.dashboard-container .avail-controls {
  display: flex !important;
  flex-wrap: wrap !important; 
  gap: 12px !important; 
  width: 100% !important;
}

.dashboard-container .avail-controls .select,
.dashboard-container .avail-controls .date { flex: 2 1 200px; display: flex; }
.dashboard-container .avail-controls .btn-wrap { flex: 0 1 auto; display: flex; }
.dashboard-container .avail-controls input.dashboard-date-override { width: 100%; min-height: 25px; }
.dashboard-container .avail-controls .btn { width: auto; padding: 17px 35px; }

/* TRANSACTIONS TABLE - NO SCROLL FIX */
.txns { width: 100%; overflow: hidden; } /* Removed overflow-x: auto */
.no-scroll-table {
  width: 100% !important;
  min-width: 0 !important; /* Overrides the 700px min-width */
  table-layout: fixed; /* Ensures column widths are strictly followed */
  border-collapse: collapse;
}

.no-scroll-table th, .no-scroll-table td {
  font-size: 12px; /* Slightly smaller to fit all columns */
  padding: 10px 4px;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 1100px) { .left-col { flex: 1 1 100%; } }
@media (max-width: 650px) {
  .rental-header-row { display: none; }
  .rental-info-wrap { gap: 12px; }
  .no-scroll-table { table-layout: auto; } /* Allow scrolling on very small screens if necessary */
  .txns { overflow-x: auto; }
}
</style>