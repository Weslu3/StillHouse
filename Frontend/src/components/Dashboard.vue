<template>
  <div class="dashboard-container">
    <div class="row responsive-row">
      
      <div class="left-col">
        <div class="card profile">
          <div style="display:flex; gap:12px; align-items:center">
            <div class="avatar">{{ userInitial }}</div>
            <div>
              <div class="username">{{ displayName }}</div>
              <div style="color:var(--muted); font-size:13px">{{ userRole === 'owner' ? 'Owner' : 'Staff' }}</div>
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

        <div class="card">
          <div class="card-title" style="margin-bottom:8px">
            Under Maintenance
          </div>
          <div style="display:flex; flex-direction:column; gap:12px">
            <div v-if="maintenanceItems.length === 0" style="color:var(--muted); font-size:13px">No items currently under maintenance.</div>
            <div v-for="m in maintenanceItems.slice(0,5)" :key="m.unit_id" style="display:flex; justify-content:space-between; align-items:center">
              <div style="font-size:13px"><strong>{{ m.brand }}</strong> {{ m.model }}</div>
              <div class="status-badge status-orange" style="margin:0"><div class="status-dot"></div>Maintenance</div>
            </div>
          </div>
        </div>
        
        <div class="card" v-if="userRole === 'owner'">
          <div class="card-title" style="margin-bottom:8px">
            System Log-ins
          </div>
          <div style="max-height: 200px; overflow-y: auto;">
            <div v-if="loginLogs.length === 0" style="color:var(--muted); font-size:13px">No log-ins found.</div>
            <div v-for="log in loginLogs" :key="log.id" style="display:flex; justify-content:space-between; align-items:center; padding-bottom:6px; border-bottom:1px solid #eee; margin-bottom:6px;">
              <div style="font-size:13px"><strong>{{ log.username }}</strong></div>
              <div style="font-size:11px; color:#888">{{ new Date(log.login_time).toLocaleString() }}</div>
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

          <div class="rentals-grid" v-if="rentals.length > 0">
            <div v-for="(r, idx) in rentals" :key="idx" class="rental-card" :class="{ 'due-glow': isDue(r.dueDate) }">
              <div class="rc-header">
                <div class="unit-pill">{{ r.unit }}</div>
                <div class="status-badge" :class="r.status === 'Completed' ? 'status-green' : 'status-blue'">
                  <div class="status-dot"></div>{{ r.status }}
                </div>
              </div>
              
              <div class="rc-body">
                <div class="rc-model" :title="r.model">{{ r.model }}</div>
                <div class="rc-renter" :title="r.renter">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  {{ r.renter }}
                </div>
              </div>
              
              <div class="rc-footer">
                <div class="rc-balance">
                   <span class="lbl">Balance</span> 
                   <span class="val">{{ r.balance }}</span>
                </div>
                <div style="display:flex; gap:6px;">
                  <button v-if="userRole === 'owner' || userRole === 'admin'" class="btn-primary-sm" title="Mark Paid & Complete" @click="markPaid(r)">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </button>
                  <button class="details-btn-outline" @click="openDetailsByUnit(r.unit)">Details</button>
                </div>
              </div>
            </div>
          </div>
          <div v-else style="padding: 30px 0; color: #888; font-size: 13px; text-align: center; background: #fdfdfd; border: 1px dashed #e2e8f0; border-radius: 12px; margin-top: 10px;">
            No ongoing rentals found.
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
const userRole = ref('');
const loginLogs = ref([]);

const userInitial = computed(() => displayName.value.charAt(0).toUpperCase());
const maintenanceItems = computed(() => allEquipment.value.filter(eq => eq.status === 'Under Maintenance'));

onMounted(() => {
  const loggedInUser = localStorage.getItem('currentUser');
  if (loggedInUser) {
    displayName.value = loggedInUser;
  }
  userRole.value = localStorage.getItem('role');
  loadDashboardData();
});

async function loadDashboardData() {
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
    
    // Fetch log-ins if owner
    if (userRole.value === 'owner') {
      const logsResp = await fetch('/api/auth/logs', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (logsResp.ok) {
        loginLogs.value = await logsResp.json();
      }
    }
  } catch(error) {
    console.warn("Could not fetch data from API.", error);
  }
}

async function markPaid(r) {
  if (!confirm(`Mark rental for ${r.renter} as Paid & Completed?`)) return;
  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`/api/transactions/${r.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ balance: 0, status: 'Paid' })
    });
    if (res.ok) {
      await loadDashboardData();
    } else {
      const dbg = await res.json();
      alert(dbg.error || 'Failed to update');
    }
  } catch (error) {
    alert('Failed to connect to server');
  }
}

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

function isDue(dueDateStr) {
  if (!dueDateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dropDate = new Date(dueDateStr);
  dropDate.setHours(0, 0, 0, 0);
  // If today is equal to or past the drop off date, it's due
  return today >= dropDate;
}
</script>

<style scoped>
.dashboard-container { width: 100%; padding: 0; }
.responsive-row { display: flex; flex-wrap: wrap; gap: 20px; width: 100%; align-items: flex-start; }
.left-col { flex: 0 0 360px; display: flex; flex-direction: column; gap: 18px; }
.right-col { flex: 1 1 500px; display: flex; flex-direction: column; gap: 8px; min-width: 300px; }

/* RENTAL GRID STYLING */
.rentals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;
  margin-top: 10px;
}
.rental-card {
  background: #fdfdfd;
  border: 1px solid #eef2f6;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}
.rental-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(0,0,0,0.04);
  border-color: #e2e8f0;
}
.rental-card.due-glow {
  border-color: #fca5a5;
  box-shadow: 0 0 14px rgba(239, 68, 68, 0.25);
  background: #fffcfc;
}
.rental-card.due-glow:hover {
  box-shadow: 0 6px 18px rgba(239, 68, 68, 0.35);
}
.rental-card.due-glow .unit-pill {
  color: #b91c1c;
  background: #fee2e2;
}

.rc-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.status-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
}
.status-blue {
  color: #3b82f6;
  background: #eff6ff;
}
.status-blue .status-dot { background: #3b82f6; }
.status-green {
  color: #10b981;
  background: #ecfdf5;
}
.status-orange {
  color: #ea580c;
  background: #ffedd5;
}
.status-orange .status-dot { background: #ea580c; }
.status-green .status-dot { background: #10b981; }
.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.rc-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.rc-model {
  font-weight: 600;
  font-size: 15px;
  color: #1e293b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rc-renter {
  display: flex;
  align-items: center;
  font-size: 13.5px;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rc-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
}
.rc-balance {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.rc-balance .lbl {
  font-size: 10px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.rc-balance .val {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}
.details-btn-outline {
  background: transparent;
  border: 1px solid #e2e8f0;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s;
}
.details-btn-outline:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #0f172a;
}
.btn-primary-sm {
  background: #10b981;
  color: #fff;
  border: none;
  padding: 6px 14px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 0.2s;
}
.btn-primary-sm:hover {
  opacity: 0.85;
}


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
  .no-scroll-table { table-layout: auto; } /* Allow scrolling on very small screens if necessary */
  .txns { overflow-x: auto; }
}
</style>