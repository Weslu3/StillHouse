<template>
  <aside class="sidebar">
    <div class="logo">stillhouse</div>
    
    <div class="menu-label">MAIN MENU</div>

    <div class="menu">
      <div 
        class="item" 
        :class="{ active: currentPage === 'dashboard' }"
        @click="$emit('change-page', 'dashboard')"
      >
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
          <rect x="3" y="3" width="8" height="8" rx="2"/>
          <rect x="13" y="3" width="8" height="8" rx="2"/>
          <rect x="3" y="13" width="8" height="8" rx="2"/>
          <rect x="13" y="13" width="8" height="8" rx="2"/>
        </svg>
        <span class="text">Dashboard</span>
      </div>

      <div 
        class="item" 
        :class="{ active: currentPage === 'transactions' }"
        @click="$emit('change-page', 'transactions')"
      >
        <svg class="icon-complex" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21.5C7.30558 21.5 3.5 17.6944 3.5 13C3.5 8.30558 7.30558 4.5 12 4.5C13.2924 4.5 14.5106 4.7885 15.6 5.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M14 8L11 5L14 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="7.5" y="10" width="10" height="7" rx="1" stroke="currentColor" stroke-width="1.5"/>
          <path d="M15 13.5C15 14.3284 15.6716 15 16.5 15C17.3284 15 18 14.3284 18 13.5C18 12.6716 17.3284 12 16.5 12" stroke="currentColor" stroke-width="1.2"/>
        </svg>
        <span class="text">Transactions</span>
      </div>

      <div 
        class="item" 
        :class="{ active: currentPage === 'inventory' }"
        @click="$emit('change-page', 'inventory')"
      >
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
          <path d="M3.3 7 12 12l8.7-5"/>
          <path d="M12 22V12"/>
        </svg>
        <span class="text">Inventory</span>
      </div>
    </div>
  </aside>
</template>

<script setup>
defineProps(['currentPage'])
defineEmits(['change-page'])
</script>

<style scoped>
.sidebar {
  background-color: #2c2821; /* cite: image_2141b5.png */
  width: 250px;
  height: 100vh;
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  color: #f5eedc;
  z-index: 100;
  transition: all 0.3s ease;
}

.logo {
  font-family: 'Inter', sans-serif;
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -2px;
  margin-bottom: 40px;
  color: #f5eedc;
  padding-left: 12px;
}

.menu-label {
  font-size: 11px;
  font-weight: 900;
  color: #8a8479; /* cite: image_2141b5.png */
  letter-spacing: 1px;
  margin-bottom: 16px;
  padding-left: 16px;
  text-transform: uppercase;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 20px;
  height: 56px; /* cite: image_2157df.png */
  border-radius: 18px; /* cite: image_2141b5.png */
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: #c9c3b8; /* cite: image_2141b5.png */
  user-select: none;
}

.icon, .icon-complex {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.text {
  font-size: 16px;
  font-weight: 500;
}

.item:hover:not(.active) {
  background: rgba(245, 238, 220, 0.05);
  color: #ffffff;
}

.item.active {
  background-color: #f5eedc; /* cite: image_2141b5.png */
  color: #2c2821; /* cite: image_2141b5.png */
}

.item.active .icon,
.item.active .icon-complex {
  color: #2c2821; /* cite: image_1f196d.png */
}

/* --- RESPONSIVE BREAKPOINT --- */
@media (max-width: 1024px) {
  .sidebar {
    width: 100%;
    height: auto;
    padding: 15px 20px;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    position: fixed; /* Stick to top on mobile */
    top: 0;
    left: 0;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  }

  .logo {
    margin-bottom: 0;
    font-size: 28px;
    padding-left: 0;
  }

  .menu-label {
    display: none; /* Hide decorative label on small screens */
  }

  .menu {
    flex-direction: row;
    gap: 8px;
  }

  .item {
    height: 44px;
    padding: 0 14px;
    gap: 8px;
    border-radius: 12px;
  }

  .text {
    font-size: 14px;
  }
}

/* Extra small screens - Hide text to only show icons */
@media (max-width: 600px) {
  .logo { font-size: 22px; }
  .item .text { display: none; }
  .item { padding: 0 12px; }
}
</style>