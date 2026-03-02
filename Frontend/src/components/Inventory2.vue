<template>
  <div class="view-items-page">
    <div class="grid">
      <section class="left-panel">
        <div class="left-card">
          <div class="left-head">
            <div class="left-head-row">
              <button class="back-btn" type="button" @click="$emit('back')">🡨</button>
              <div class="cat-title">{{ categoryLabel }}</div>

              <div class="menu-wrap" @click.stop>
                <button class="menu-btn" type="button" @click="menuOpen = !menuOpen">▾</button>

                <div class="menu" :class="{ hidden: !menuOpen }">
                  <button class="menu-item" type="button" @click="menuOpen=false; openAddItem()">
                    <span class="mi-ic">＋</span>
                    <span>Add New Item</span>
                  </button>

                  <button
                    class="menu-item"
                    type="button"
                    :disabled="!activeItem"
                    @click="menuOpen=false; openEditItem()"
                  >
                    <span class="mi-ic">✎</span>
                    <span>Edit Item</span>
                  </button>

                  <div class="menu-sep"></div>

                  <button
                    class="menu-item danger"
                    type="button"
                    :disabled="!activeItem"
                    @click="menuOpen=false; openDeleteItem()"
                  >
                    <span class="mi-ic">🗑</span>
                    <span>Delete Item</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="controls-row">
              <div class="search-wrap">
                <span class="search-ic" aria-hidden="true"></span>
                <input class="global-input search-input-override" v-model.trim="searchQuery" placeholder="Search..." />
              </div>
              
              <div class="filter-wrap">
                <span class="filter-ic"></span>
                <select v-model="statusFilter" class="status-select">
                  <option value="All Status">All Status</option>
                  <option value="Available">Available</option>
                  <option value="Rented">Rented</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Under Maintenance">Under Maintenance</option>
                  <option value="Missing">Missing</option>
                  <option value="Retired">Retired</option>
                </select>
              </div>
            </div>
            
            <div class="results-info">
              Showing {{ filteredItemsList.length }} of {{ itemsList.length }} items
            </div>
          </div>

          <div class="item-list">
            <div
              v-for="it in filteredItemsList"
              :key="it.id"
              class="item-row"
              :class="{ active: it.id === activeId }"
              @click="select(it.id)"
            >
              <div class="item-left">
                <div class="thumb"><img :src="it.icon || fallbackIcon" alt="" /></div>
                <div class="it-text">
                  <p class="it-name">{{ it.name }}</p>
                  <p class="it-sub">{{ it.sub }}</p>
                </div>
              </div>

              <span class="badge" :class="badgeClass(it.status)">
                {{ it.status || 'Available' }}
              </span>
            </div>

            <div v-if="!filteredItemsList.length" class="inv-empty">No items found matching criteria.</div>
          </div>
        </div>
      </section>

      <section class="right-panel">
        <div class="tabs-nav">
          <button :class="{ active: currentTab === 'details' }" @click="currentTab = 'details'">Details</button>
          <button :class="{ active: currentTab === 'maintenance' }" @click="currentTab = 'maintenance'">Maintenance</button>
          <button :class="{ active: currentTab === 'history' }" @click="currentTab = 'history'">Rental History</button>
        </div>

        <div v-if="currentTab === 'details'" class="card big">
          <div class="card-title">Equipment Information</div>
          <div class="info-grid">
            <div class="info-col">
              <div><div class="k">Unit No.</div><div class="v">{{ activeItem?.info?.unitNo || '' }}</div></div>
              <div><div class="k">Brand</div><div class="v">{{ activeItem?.info?.brand || '' }}</div></div>
              <div><div class="k">Model</div><div class="v">{{ activeItem?.info?.model || '' }}</div></div>
              <div><div class="k">Type</div><div class="v">{{ activeItem?.info?.type || '' }}</div></div>
            </div>
            <div class="status-wrap">
              <div class="k">Status</div>
              <div class="status-pill" :class="statusPillClass(activeItem?.status)">
                {{ activeItem?.status || '' }}
              </div>
            </div>
          </div>
          <div class="divider"></div>
          <div class="stats-grid">
            <div><div class="k">Date Purchased</div><div class="v">{{ activeItem?.info?.purchased || '' }}</div></div>
            <div><div class="k">Rentals Completed</div><div class="v">{{ rentalsCompleted }}</div></div>
            <div><div class="k">Total Days Rented</div><div class="v">{{ totalDaysRented }}</div></div>
            <div><div class="k">Rental Price</div><div class="v">{{ activeItem?.info?.price || '' }}</div></div>
          </div>
        </div>

        <div v-if="currentTab === 'maintenance'" class="card big">
          <div class="maint-header-row">
            <div>
              <div class="card-title">Maintenance Record</div>
              <p class="maint-cost-sub">Total Maintenance Cost: ₱{{ (totalMaintCost || 0).toLocaleString() }}</p>
            </div>
            <button class="btn primary dark-maint" @click="openMaintModal">
              <img src="/icons/add.png" alt="" class="btn-custom-icon" /> 
              Add Record
            </button>
          </div>

          <div class="maint-content">
            <div v-if="!activeItem?.maintenance?.length" class="inv-empty-maint">
              No maintenance records yet.
            </div>
            <div v-else class="maint-table">
              <div class="maint-row" v-for="m in activeItem.maintenance" :key="m.id">
                <div class="m-type">
                  <strong>{{ m.type }}</strong> <small>{{ m.date }}</small>
                  <div v-if="m.partsReplaced" class="m-parts">Parts: {{ m.partsReplaced }}</div>
                </div>
                <div class="m-desc">{{ m.description }}</div>
                <div class="m-actions-cell">
                   <div class="m-cost">₱{{ (m.cost || 0).toLocaleString() }}</div>
                   <div class="m-record-btns">
                      <button class="m-edit-btn" title="Edit Record" @click="openEditMaint(m)">✎</button>
                      <button class="m-delete-btn" title="Delete Record" @click="deleteMaintRecord(m.id)">🗑</button>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="currentTab === 'history'" class="bottom-row full-width">
          <div class="card">
            <div class="card-title">Rental History</div>
            <div class="table">
              <div class="thead">
                <div>Days</div><div>Rental Details</div><div>Status</div>
              </div>
              <div class="tbody">
                <div class="tr" v-for="(h, idx) in filteredHistory" :key="idx">
                  <div class="rh-days">{{ h.days }}</div>
                  <div>
                    <div class="detail-top">{{ h.code }}</div>
                    <div class="detail-sub">{{ h.date }}</div>
                  </div>
                  <div class="small-pill" :class="smallPillClass(h.status)">{{ h.status }}</div>
                </div>
                <div v-if="!filteredHistory.length" class="inv-empty">No rentals for this day.</div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="cal-head">
              <button class="cal-nav" type="button" @click="prevMonth">‹</button>
              <div class="cal-title">{{ calTitle }}</div>
              <button class="cal-nav" type="button" @click="nextMonth">›</button>
            </div>
            <div class="cal-dow">
              <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
            </div>
            <div class="cal-days">
              <div
                v-for="(d, i) in calendarDays"
                :key="i"
                class="cal-day"
                :class="{ muted: d.muted, selected: d.selected, 'has-order': d.hasOrder }"
                @click="selectDay(d)"
              >
                {{ d.label }}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <div class="inv-modal" :class="{ hidden: !maintModal.open }">
      <div class="inv-modal-overlay" @click="closeMaintModal"></div>
      <div class="inv-modal-card maintenance-card" role="dialog">
        <div class="modal-head">
          <div class="modal-title-group">
            <div class="modal-title-row"> 
              <h3>{{ maintModal.mode === 'edit' ? 'Edit Record' : 'Schedule Maintenance' }}</h3>
            </div>
            <p class="modal-subtitle">Record maintenance activities and schedule next service</p>
          </div>
          <button class="modal-x" type="button" @click="closeMaintModal">✕</button>
        </div>
        <form class="modal-body" @submit.prevent="saveMaintenance">
          <div class="maint-item-preview">
            <strong>{{ activeItem?.name }}</strong>
            <p>SN: {{ activeItem?.info?.unitNo }}</p>
          </div>
          <div class="modal-grid">
            <div class="field">
              <label>Maintenance Type</label>
              <select v-model="maintForm.type">
                <option>Preventative</option>
                <option>Repair</option>
                <option>Cosmetic</option>
                <option>Inspection</option>
              </select>
            </div>
            <div class="field">
              <label>Cost (₱)</label>
              <input class="global-input" type="number" v-model.number="maintForm.cost" placeholder="0.00" />
            </div>
          </div>
          <div class="field">
            <label>Technician</label>
            <input class="global-input" v-model="maintForm.technician" placeholder="Enter technician name" />
          </div>
          <div class="field">
            <label>Description</label>
            <textarea class="global-textarea" v-model="maintForm.description" placeholder="Describe the work performed..." rows="3"></textarea>
          </div>
          <div class="field">
            <label>Parts Replaced</label>
            <input class="global-input" v-model="maintForm.partsReplaced" placeholder="e.g., Battery, Lens cap, Memory card slot" />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" @click="closeMaintModal">Cancel</button>
            <button type="submit" class="btn primary">{{ maintModal.mode === 'edit' ? 'Save Changes' : 'Add Maintenance Record' }}</button>
          </div>
        </form>
      </div>
    </div>

    <div class="inv-modal" :class="{ hidden: !itemModal.open }">
      <div class="inv-modal-overlay" @click="closeItemModal"></div>
      <div class="inv-modal-card" role="dialog">
        <div class="modal-head">
          <h3>{{ itemModal.mode === 'add' ? 'Add New' : 'Edit' }} {{ labelSingular }}</h3>
          <button class="modal-x" type="button" @click="closeItemModal">✕</button>
        </div>
        <form class="modal-body" @submit.prevent="saveItem">
          <div class="modal-layout">
            <div class="photo-pane">
              <div class="photo-label">Photo</div>
              <div class="photo-box">
                <div v-if="!form.icon" class="photo-empty">No photo</div>
                <img v-else :src="form.icon" alt="" />
              </div>
              <div class="photo-actions">
                <input class="file-input" type="file" accept="image/*" @change="onPhoto" onclick="this.value=null" />
                <button type="button" class="btn ghost" @click="form.icon=''">Remove</button>
              </div>
            </div>
            <div class="fields-pane">
              <div class="modal-grid">
                <div class="field" v-if="itemModal.mode === 'edit'">
                  <label>Unit No.</label>
                  <input class="global-input" :value="form.unitNo" disabled />
                </div>
                <div class="field"><label>Brand</label><input class="global-input" v-model.trim="form.brand" required /></div>
                <div class="field"><label>Name</label><input class="global-input" v-model.trim="form.name" required /></div>
                <div class="field"><label>Subtitle</label><input class="global-input" v-model.trim="form.sub" required /></div>
                <div class="field">
                  <label>Status</label>
                  <select v-model="form.status" required>
                    <option>Available</option>
                    <option>Rented</option>
                    <option>Reserved</option>
                    <option>Under Maintenance</option>
                    <option>Missing</option>
                    <option>Retired</option>
                  </select>
                </div>
                <div class="field"><label>Date Purchased</label><input class="global-input" v-model.trim="form.purchased" required /></div>
                <div class="field"><label>Rental Price</label><input class="global-input" v-model.number="form.pricePerDay" type="number" required /></div>
              </div>
              <div class="modal-actions">
                <button type="button" class="btn ghost" @click="closeItemModal">Cancel</button>
                <button type="submit" class="btn primary">Save {{ itemModal.mode === 'add' ? 'Item' : 'Changes' }}</button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>

    <div class="inv-modal" :class="{ hidden: !deleteOpen }">
      <div class="inv-modal-overlay" @click="closeDelete"></div>
      <div class="inv-modal-card inv-modal-card-sm" role="dialog">
        <div class="modal-head">
          <h3>Delete {{ labelSingular }}</h3>
          <button class="modal-x" type="button" @click="closeDelete">✕</button>
        </div>
        <div class="modal-body">
          <p>Are you sure you want to delete this item? This action cannot be undone.</p>
          <div class="modal-actions">
            <button type="button" class="btn ghost" @click="closeDelete">Cancel</button>
            <button type="button" class="btn danger" @click="confirmDelete">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { getItems, addInventoryItem, updateInventoryItem, deleteInventoryItem, getMaintenance, addMaintenanceRecord, updateMaintenanceRecord, deleteMaintenanceRecord } from '../lib/inventoryStore'

const props = defineProps({ category: { type: String, default: 'cameras' } })
const emit = defineEmits(['back'])

/* State Management */
const currentTab = ref('details')
const menuOpen = ref(false)
const selectedCategory = ref(props.category)
const activeId = ref(null)
const itemsList = ref([])

/* Search & Filter State */
const searchQuery = ref('')
const statusFilter = ref('All Status')

/* Labels */
const LABEL = { cameras:'Cameras', lenses:'Lenses', tripods:'Tripods', printer:'Printers', accessories:'Accessories', addons:'Add-ons' }
const categoryLabel = computed(() => LABEL[selectedCategory.value] || 'Items')
const SINGULAR = { cameras: 'Camera', lenses: 'Lens', tripods: 'Tripod', printer: 'Printer', accessories: 'Accessory', addons:'Add-on' }
const labelSingular = computed(() => SINGULAR[selectedCategory.value] || 'Item')

const DB_TYPE_MAP = {
  cameras: "Body",
  lenses: "Lens",
  accessories: "Accessory",
  tripods: "Tripod",
  printer: "Printer",
  addons: "Add-on"
}

/* Filtering Logic */
const filteredItemsList = computed(() => {
  let list = [...itemsList.value]
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(it => 
      (it.name || "").toLowerCase().includes(q) || 
      (it.info?.unitNo?.toString() || "").toLowerCase().includes(q) || 
      (it.info?.brand || "").toLowerCase().includes(q)
    )
  }
  if (statusFilter.value !== 'All Status') {
    list = list.filter(it => it.status === statusFilter.value)
  }
  return list
})

const activeItem = computed(() => itemsList.value.find(x => x.id === activeId.value) || null)

/* Data Loading */
async function loadData() {
  itemsList.value = await getItems(selectedCategory.value)
  if (itemsList.value.length > 0) {
    if (!activeId.value || !itemsList.value.find(x => x.id === activeId.value)) {
      activeId.value = itemsList.value[0].id
    }
    // Fetch maintenance for active item immediately
    if (activeId.value) await loadMaintenance(activeId.value)
  } else {
    activeId.value = null
  }
}

async function loadMaintenance(id) {
  const item = itemsList.value.find(x => x.id === id)
  if (item) {
    item.maintenance = await getMaintenance(id)
  }
}

onMounted(() => {
  loadData()
  document.addEventListener('click', () => { menuOpen.value = false })
})

watch(() => props.category, (newVal) => {
  selectedCategory.value = newVal
  loadData()
})

async function select(id) {
  activeId.value = id
  selectedDate.value = null
  currentTab.value = 'details'
  await loadMaintenance(id)
}

/* Maintenance Logic */
const maintModal = reactive({ open: false, mode: 'add', editId: null })
const maintForm = reactive({ type: 'Preventative', cost: 0, technician: '', description: '', partsReplaced: '' })

/**
 * UPDATED: Dynamic sum of all maintenance costs for activeItem
 */
const totalMaintCost = computed(() => {
  if (!activeItem.value?.maintenance) return 0
  return activeItem.value.maintenance.reduce((sum, m) => sum + (Number(m.cost) || 0), 0)
})

function openMaintModal() { 
  maintModal.open = true; 
  maintModal.mode = 'add';
  maintModal.editId = null;
  Object.assign(maintForm, { type: 'Preventative', cost: 0, technician: '', description: '', partsReplaced: '' }) 
}

function openEditMaint(m) {
  maintModal.open = true;
  maintModal.mode = 'edit';
  maintModal.editId = m.id;
  Object.assign(maintForm, { ...m });
}

async function deleteMaintRecord(mId) {
  if (!activeItem.value) return
  await deleteMaintenanceRecord(mId)
  await loadMaintenance(activeId.value)
}

function closeMaintModal() { maintModal.open = false }

async function saveMaintenance() {
  if (!activeItem.value) return

  const payload = { ...maintForm, equipment_id: activeId.value }

  if (maintModal.mode === 'edit') {
    await updateMaintenanceRecord(maintModal.editId, payload)
  } else {
    await addMaintenanceRecord(payload)
  }

  await loadMaintenance(activeId.value)
  closeMaintModal()
}

/* UI Helpers */
const fallbackIcon = '/vite.svg'
function badgeClass(status) {
  const s = (status || '').toLowerCase()
  if (s.includes('missing') || s.includes('retired')) return 'bad'
  if (s.includes('maintenance') || s.includes('reserved')) return 'warn'
  return 'good'
}
function statusPillClass(status) {
  const s = (status || '').toLowerCase()
  if (s.includes('missing') || s.includes('retired')) return 'bad'
  if (s.includes('maintenance')) return 'warn'
  return ''
}
function smallPillClass(status) { return (status || '').toLowerCase().includes('cancel') ? 'red' : 'blue' }

/* Calendar Logic */
const selectedDate = ref(null)
const calYear = ref(2025), calMonth = ref(9) 
const calTitle = computed(() => {
  const names = ["January","February","March","April","May","June","July","August","September","October","November","December"]
  return `${names[calMonth.value]} ${calYear.value}`
})
const calendarDays = computed(() => {
  const y = calYear.value, m = calMonth.value
  const first = new Date(y, m, 1).getDay()
  const count = new Date(y, m + 1, 0).getDate()
  const prevCount = new Date(y, m, 0).getDate()
  const out = []
  for(let i=0;i<first;i++) out.push({ label:String(prevCount-first+1+i), muted:true })
  for(let d=1; d<=count; d++){
    const iso = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
    const hasOrder = (activeItem.value?.history || []).some(h => h.start && h.end && iso >= h.start && iso <= h.end)
    out.push({ label:String(d), muted:false, selected:selectedDate.value===iso, hasOrder, iso })
  }
  return out
})
function prevMonth(){ calMonth.value--; if(calMonth.value < 0){ calMonth.value = 11; calYear.value-- }}
function nextMonth(){ calMonth.value++; if(calMonth.value > 11){ calMonth.value = 0; calYear.value++ }}
function selectDay(d){ if(!d.muted && d.iso) selectedDate.value = d.iso }

const filteredHistory = computed(() => {
  const rows = activeItem.value?.history || []
  if(!selectedDate.value) return rows
  return rows.filter(h => selectedDate.value >= h.start && selectedDate.value <= h.end)
})

/* Stats */
const rentalsCompleted = computed(() => (activeItem.value?.history || []).filter(h => h.status === 'Completed').length)
const totalDaysRented = computed(() => (activeItem.value?.history || []).reduce((sum, h) => sum + Number(h.days || 0), 0))

/* Item Management */
const itemModal = reactive({ open:false, mode:'add', editId:null })
const form = reactive({ icon:'', unitNo:'', brand:'', name:'', sub:'', type:'', status:'Available', purchased:'', pricePerDay: null })

function openAddItem(){ 
  itemModal.open=true; itemModal.mode='add'; 
  Object.assign(form, {icon:'', unitNo:'', brand:'', name:'', sub:'', type:'', status:'Available', purchased:'', pricePerDay: null})
}
function openEditItem(){
  if(!activeItem.value) return
  itemModal.open=true; itemModal.mode='edit'; itemModal.editId=activeId.value
  const it = activeItem.value
  Object.assign(form, { icon: it.icon, unitNo: it.info.unitNo, brand: it.info.brand, name: it.name, sub: it.sub, type: it.info.type, status: it.status, purchased: it.info.purchased, pricePerDay: parseInt(String(it.info.price).replace(/\D/g,'')) })
}
function closeItemModal(){ itemModal.open = false }
function onPhoto(e){
  const f = e.target.files?.[0]; if(!f) return
  const r = new FileReader(); r.onload = () => { form.icon = String(r.result) }; r.readAsDataURL(f)
}
async function saveItem(){
  const mappedType = DB_TYPE_MAP[selectedCategory.value] || 'Body';
  const payload = { 
    icon: form.icon, 
    name: form.name, 
    sub: form.sub, 
    status: form.status, 
    info: { 
      unitNo: form.unitNo, 
      brand: form.brand, 
      type: mappedType, 
      purchased: form.purchased, 
      pricePerDay: form.pricePerDay,
      name: form.name,
      status: form.status
    } 
  }
  if(itemModal.mode === 'add') await addInventoryItem(selectedCategory.value, payload)
  else await updateInventoryItem(selectedCategory.value, itemModal.editId, payload)
  await loadData(); closeItemModal()
}
const deleteOpen = ref(false)
function openDeleteItem(){ deleteOpen.value = true }
function closeDelete(){ deleteOpen.value = false }
async function confirmDelete(){ 
  await deleteInventoryItem(selectedCategory.value, activeId.value); 
  activeId.value = null; 
  await loadData(); 
  closeDelete() 
}
</script>

<style scoped>
/* Maintenance Record Table Update */
.m-parts {
  font-size: 11px;
  color: #64748b;
  margin-top: 4px;
}

.m-actions-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.m-record-btns {
  display: flex;
  gap: 6px;
}

.m-edit-btn, .m-delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
  border-radius: 4px;
  transition: background 0.2s;
}

.m-edit-btn:hover { background: #f1f5f9; color: #1670ff; }
.m-delete-btn:hover { background: #fee2e2; color: #ef4444; }

/* Control Row (Search & Filter) */
.controls-row {
  display: flex;
  gap: 12px;
  margin-top: 15px;
  padding: 0 4px;
}

.search-wrap {
  position: relative;
  flex: 1;
  margin-right: 25px;
}

.search-wrap input.search-input-override {
  width: 100%;
  padding: 8px 12px 8px 36px !important;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  background: #f1f5f9;
  font-size: 11px;
  outline: none;
  transition: border-color 0.2s;
}

.search-ic {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 14px;
  height: 14px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'%3E%3C/path%3E%3C/svg%3E") no-repeat center;
}

.filter-wrap {
  display: flex;
  align-items: center;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 0 8px;
  width: fit-content; 
}

.status-select {
  border: none;
  background: transparent;
  font-size: 11px;
  font-weight: 600;
  color: #1e293b;
  outline: none;
  cursor: pointer;
  width: 100px;
  padding-right: 4px;
}

.filter-ic {
  width: 10px;
  height: 14px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z'%3E%3C/path%3E%3C/svg%3E") no-repeat center;
}

.results-info {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 12px;
  padding-left: 4px;
}

/* Tabs and Layout */
.tabs-nav {
  display: flex;
  gap: 10px;
  background: #e9e5de;
  padding: 5px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.tabs-nav button {
  flex: 1;
  border: none;
  background: transparent;
  padding: 10px;
  border-radius: 8px;
  font-weight: 600;
  color: #666;
  cursor: pointer;
}

.tabs-nav button.active {
  background: white;
  color: #111;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.maint-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.dark-maint {
  background: #1a1a1a;
  color: white;
  border-radius: 8px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.maint-cost-sub {
  color: #64748b;
  font-size: 0.9rem;
  margin-top: 4px;
}

.maint-item-preview {
  background: #f8fafc;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.btn-custom-icon {
  width: 25px;
  height: auto;
  margin-right: 8px;
  filter: brightness(0) invert(1); 
  vertical-align: middle;
}

.maint-table { border: 1px solid #eee; border-radius: 10px; overflow: hidden; }
.maint-row { display: grid; grid-template-columns: 150px 1fr 100px; padding: 12px 16px; border-bottom: 1px solid #eee; align-items: center; }
.maint-row:last-child { border-bottom: none; }
.m-cost { color: #1670ff; font-weight: 600; text-align: right; }

/* Calendar Styles */
.cal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
.cal-dow { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-size: 12px; color: #999; margin-bottom: 10px; }
.cal-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
.full-width { grid-column: span 2; }

.view-items-page .cal-day {
  height: 32px;
  width: 32px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  position: relative;
  border-radius: 50%;
  cursor: pointer;
}

.view-items-page .cal-day.muted { color: #c9c9c9; cursor: default; }

.view-items-page .cal-day.selected {
  background: #ff4d4d !important;
  color: #fff !important;
  font-weight: 700;
}

.view-items-page .cal-day.has-order::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 12px;
  height: 1.5px;
  background: #111;
  border-radius: 0;
}

.view-items-page .cal-day.selected.has-order::after {
  background: #fff;
}
</style>

<style src="../assets/viewItems.css"></style>