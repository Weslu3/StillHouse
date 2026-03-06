<template>
  <div class="page inventory-root">
    <div v-if="mode === 'categories'" class="content inventory-page">
      <div class="topbar">
        <h1 class="h1">Inventory</h1>

        <div class="search-wrap">
          <span class="search-ic" aria-hidden="true"></span>
          <input class="global-input search-input-override" v-model.trim="q" placeholder="Search..." />
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div class="panel-title">Categories</div>

          <div class="panel-controls">
            <button v-if="userRole === 'owner'" class="btn primary" @click="openCategoryModal">
              <span class="btn-plus">+</span>
              Add New
            </button>

          </div>
        </div>

        <div class="rows">
          <div
            v-for="c in filteredCategories"
            :key="c.key"
            class="row"
            :class="{ selected: c.key === category }"
            @click="category = c.key"
          >
            <div class="row-left">
              <div class="cat-ic">
                <img class="cat-img" :src="c.icon" :alt="c.label" />
              </div>
              <div class="text">
                <p class="name">{{ c.label }}</p>
                <p class="desc">{{ c.desc }}</p>
              </div>
            </div>

            <div class="row-right">
              <button class="view" @click.stop="goItems(c.key)">View Items</button>
              <span class="chev">›</span>
            </div>
          </div>
          <div v-if="filteredCategories.length === 0" class="no-results">
            No categories found matching your criteria.
          </div>
        </div>
      </div>
    </div>

    <div v-else class="itemsWrap">
      <InventoryPage
        :category="category"
        :categories="categories"
        @back="mode = 'categories'"
      />
    </div>

    <div class="cat-modal" :class="{ hidden: !catModal.open }">
      <div class="cat-overlay" @click="closeCategoryModal"></div>

      <div class="cat-card" role="dialog" aria-modal="true">
        <div class="cat-head">
          <h3 class="cat-title">Add New Category</h3>
          <button class="cat-x" type="button" @click="closeCategoryModal">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <form class="cat-body" @submit.prevent="saveCategory">
          <div class="cat-layout">
            <div class="cat-icon-pane">
              <div class="cat-label">Icon</div>

              <div class="cat-icon-box">
                <div v-if="!catForm.icon" class="cat-icon-empty">No icon</div>
                <img v-else :src="catForm.icon" alt="Category icon" />
              </div>

              <div class="cat-icon-actions">
                <input
                  class="file-input"
                  type="file"
                  accept="image/*"
                  @change="onCategoryIcon"
                  onclick="this.value=null"
                />
                <button type="button" class="btn ghost" @click="catForm.icon = ''">
                  Remove
                </button>
                <small class="cat-hint">PNG/JPG recommended</small>
              </div>
            </div>

            <div class="cat-fields">
              <div class="field">
                <label>Product/Category Name</label>
                <input class="global-input" v-model.trim="catForm.label" placeholder="e.g. Lighting" required />
              </div>

              <div class="field">
                <label>Description</label>
                <textarea class="global-textarea"
                  v-model.trim="catForm.desc"
                  placeholder="Short description for this category"
                  rows="4"
                  required
                ></textarea>
              </div>

              <p class="cat-error" v-if="catModal.error">{{ catModal.error }}</p>

              <div class="cat-actions">
                <button type="button" class="btn ghost" @click="closeCategoryModal">
                  Cancel
                </button>
                <button type="submit" class="btn primary">
                  Save Category
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import InventoryPage from './Inventory2.vue'

const userRole = ref(localStorage.getItem('role') || 'admin')
const mode = ref('categories')
const category = ref('cameras')
const q = ref('')

const categories = ref([
  { key: 'cameras', label: 'Cameras', desc: 'Canon and Sony cameras for photo and video shoots.', icon: '/icons/camera.png' },
  { key: 'lenses', label: 'Lenses', desc: 'Prime and zoom lenses for different shooting needs.', icon: '/icons/lense.png' },
  { key: 'tripods', label: 'Tripods', desc: 'Support gear for steady shots and stable setups.', icon: '/icons/tripod.png' },
  { key: 'printer', label: 'Printers', desc: 'Photo printers and consumables for output & proofs.', icon: '/icons/printer.png' },
  { key: 'accessories', label: 'Accessories', desc: 'Batteries, chargers, memory cards, and other add-ons.', icon: '/icons/accessories.png' },
  { key: 'addons', label: 'Add-ons', desc: 'Additional equipment added to transactions.', icon: '/icons/accessories.png' },
])

const filteredCategories = computed(() => {
  const s = q.value.toLowerCase()
  if (!s) return categories.value
  return categories.value.filter(c => (c.label + ' ' + c.desc).toLowerCase().includes(s))
})

function goItems(key) {
  category.value = key
  mode.value = 'items'
}

/* Category Logic */
const catModal = reactive({ open: false, error: '' })
const catForm = reactive({ label: '', desc: '', icon: '' })

function openCategoryModal() {
  catModal.open = true
  catModal.error = ''
  catForm.label = ''
  catForm.desc = ''
  catForm.icon = ''
}

function closeCategoryModal() {
  catModal.open = false
}


function makeKey(label) {
  const base = String(label || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
  let k = base || `category-${Date.now()}`
  let i = 1
  while (categories.value.some(c => c.key === k)) { k = `${base || 'category'}-${i++}` }
  return k
}

function onCategoryIcon(e) {
  const f = e.target.files?.[0]
  if (!f) return
  const r = new FileReader()
  r.onload = () => { catForm.icon = String(r.result || '') }
  r.readAsDataURL(f)
}

function saveCategory() {
  catModal.error = ''
  const name = String(catForm.label || '').trim()
  const desc = String(catForm.desc || '').trim()

  if (!name || !desc) {
    catModal.error = 'Please fill in the category name and description.'
    return
  }
  if (!catForm.icon) {
    catModal.error = 'Please upload an icon.'
    return
  }

  categories.value.push({
    key: makeKey(name),
    label: name,
    desc,
    icon: catForm.icon,
  })
  closeCategoryModal()
}
</script>

<style scoped>
:global(:root){
  --inv-bg: #f5f1ea;
  --inv-panel: #ffffff;
  --inv-muted: #7e7e7e;
  --inv-text: #161616;
  --inv-border: #ececec;
  --inv-shadow: 0 10px 22px rgba(0,0,0,.06);
  --inv-blue: #2f6bff;
  --inv-rowBlue: #eaf2ff;
  --inv-rowHover: #f6f8ff;
  --inv-danger: #ef4444;
}

.page { background: var(--inv-bg); min-height: 100vh; overflow-y: auto; font-family: inherit; }
.content { padding: 26px 34px; }

.topbar {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap: 16px;
  margin-bottom: 25px;
}

.h1 { margin:0; font-size: 29px; font-weight: 700; color: var(--inv-text); font-family: inherit; }

.search-wrap { position: relative; width: 300px; }
.search-wrap input.search-input-override {
  width: 100%;
  padding: 10px 15px 10px 42px !important;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background: white;
  outline: none;
  font-family: inherit;
}
.search-ic {
  position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
  width: 16px; height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'%3E%3C/path%3E%3C/svg%3E") no-repeat center / contain;
  opacity: .55; pointer-events: none;
}

/* Panel */
.panel { background: var(--inv-panel); border: 1px solid var(--inv-border); border-radius: 12px; box-shadow: var(--inv-shadow); overflow: hidden; }
.panel-head { display:flex; align-items:center; justify-content:space-between; padding: 12px 20px; background: #fff; }
.panel-title { font-size: 20px; font-weight: 600; color: #2a2a2a; font-family: inherit; }
.panel-controls { display: flex; gap: 10px; align-items: center; }

/* Buttons */
.btn { display:inline-flex; align-items:center; gap: 8px; height: 32px; border-radius: 8px; border: 0; padding: 0 14px; cursor:pointer; font-weight: 500; font-size: 14px; transition: all 0.2s; font-family: inherit; }
.btn.primary { background: #1670ff; color: #fff; }
.btn.primary:hover { background: #005ae2; }

.btn-white { 
  background: #ffffff; 
  color: #ff4d4f; 
  border: 1px solid #ffccc7; 
  transition: all 0.2s ease;
  font-family: inherit;
}

.btn-white:hover:not(:disabled) { 
  color: #ffffff; 
  border-color: #ff4d4f; 
  background: #ff4d4f; 
}

.btn-white:disabled { 
  opacity: 0.4; 
  cursor: not-allowed; 
  filter: grayscale(1);
}

.btn-trash-svg {
  width: 16px;
  height: 16px;
  margin-right: 4px;
}

.btn-plus, .btn-trash { font-size: 16px; line-height: 1; }
.btn-plus { background: rgba(255,255,255,.18); width: 18px; height: 18px; border-radius: 4px; display: grid; place-items: center; }

.btn.ghost { background: #fff; color: #ff2828; border: 1px solid var(--inv-border); font-family: inherit; }

/* Rows */
.rows { border-top: 1px solid var(--inv-border); }
.row { min-height: 74px; display:grid; grid-template-columns: 1fr auto; align-items:center; padding: 16px 20px; border-top: 1px solid var(--inv-border); background: #fff; cursor:pointer; }
.row:first-child { border-top: none; }
.row:hover { background: var(--inv-rowHover); }
.row.selected { background: var(--inv-rowBlue); position:relative; }
.row.selected::before { content:""; position:absolute; left:0; top:0; bottom:0; width: 4px; background: var(--inv-blue); }

.row-left { display:flex; align-items:center; gap: 14px; min-width:0; }
.cat-ic { width: 36px; height: 36px; border-radius: 10px; border: 1px solid var(--inv-border); background: #f4f4f4; display:grid; place-items:center; flex: 0 0 auto; }
.cat-img { width: 30px; height: 30px; object-fit: contain; }
.text { min-width:0; }
.name { margin:0; font-size: 16px; font-weight: 600; color: var(--inv-text); font-family: inherit; }
.desc { margin: 2px 0 0 0; font-size: 13px; color: var(--inv-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width: 70ch; font-family: inherit; }

.view { height: 25px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--inv-border); background: #fff; font-size: 12px; font-weight: 500; color: #333; cursor:pointer; font-family: inherit; }
.chev { opacity:.7; font-weight: 900; font-size: 14px; margin-left: 8px; }
.no-results { padding: 40px; text-align: center; color: var(--inv-muted); font-size: 14px; font-family: inherit; }

/* Modal */
.cat-modal.hidden { display:none; }
.cat-modal { position: fixed; inset: 0; z-index: 9999; overflow-y: auto; }
.cat-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); }
.cat-card { margin: 40px auto; position: relative; width: min(860px, calc(100% - 32px)); background: #fff; border-radius: 14px; box-shadow: 0 18px 40px rgba(0,0,0,.18); overflow: hidden; font-family: inherit; }
.cat-head { display:flex; align-items:center; justify-content:space-between; padding: 14px 16px; border-bottom: 1px solid var(--inv-border); }
.cat-title { margin:0; font-size: 16px; font-weight: 800; color: #222; font-family: inherit; }
.cat-x { background: none; border: none; cursor: pointer; color: #94a3b8; display: flex; align-items: center; justify-content: center; padding: 4px; border-radius: 6px; transition: color 0.2s; }
.cat-x:hover { color: #ef4444; }
.cat-body { padding: 16px; }
.cat-layout { display:grid; grid-template-columns: 260px 1fr; gap: 16px; }
.cat-icon-pane { border: 1px solid var(--inv-border); border-radius: 12px; padding: 12px; background: #fafafa; }
.cat-icon-box { height: 180px; border-radius: 12px; border: 1px solid var(--inv-border); background: #fff; display:grid; place-items:center; overflow:hidden; }
.cat-icon-box img { width: 100%; height: 100%; object-fit: cover; }
.cat-fields .field { display:flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.cat-fields label { font-size: 12px; color: #555; font-weight: 600; font-family: inherit; }

.cat-actions { margin-top: 12px; display:flex; justify-content:flex-end; gap: 10px; }

@media (max-width: 860px) {
  .topbar { flex-direction:column; align-items:flex-start; }
  .search-wrap { width: 100%; }
  .cat-layout { grid-template-columns: 1fr; }
}
</style>