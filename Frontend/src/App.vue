<template>
  <template v-if="isAuthPage">
    <router-view />
  </template>

  <div v-else class="app">
    <Sidebar :currentPage="activePage" @change-page="activePage = $event" />

    <main class="content">
      <Dashboard v-if="activePage === 'dashboard'" />
      <TransactionPage v-if="activePage === 'transactions'" />
      <InventoryView v-if="activePage === 'inventory'" />
    </main>

    <EquipmentModal
      v-if="modalUnit"
      :unitData="modalUnit"
      @close="modalUnit = null"
      @assign="assignFromModal"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router' // Import useRoute
import Sidebar from './components/Sidebar.vue'
import Dashboard from './components/Dashboard.vue' 
import TransactionPage from './components/TransactionPage.vue' 
import InventoryView from './components/Inventory1.vue'
import EquipmentModal from './components/EquipmentModal.vue'
import './styles.css'

const route = useRoute()

// Computed property to check if we are on Login or Signup
const isAuthPage = computed(() => {
  return ['Login', 'Signup'].includes(route.name)
})

const activePage = ref('dashboard') 
const modalUnit = ref(null)

onMounted(() => {
  // Send heartbeat every 3 seconds to keep backend alive
  setInterval(() => {
    fetch('/api/heartbeat').catch(() => {});
  }, 3000);
});

window.__openUnitModal = (unit) => {
  modalUnit.value = unit
}

function assignFromModal(unitData) {
  unitData.status = 'Unavailable'
  modalUnit.value = { ...unitData }
  alert(`Assigned ${unitData.unit} (demo). Status updated to Unavailable.`)
}
</script>

<style>
/* Ensure your layout styles don't interfere with the full-screen auth pages */
.app {
  display: flex;
  min-height: 100vh;
}
.content {
  flex: 1;
}
</style>
