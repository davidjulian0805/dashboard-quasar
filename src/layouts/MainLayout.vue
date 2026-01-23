<template>
  <q-layout view="lHh Lpr lFf" class="app-shell">
    
    <!-- Sidebar Drawer -->
    <q-drawer 
      v-model="drawerOpen" 
      show-if-above 
      bordered 
      :width="drawerWidth" 
      class="app-sidebar bg-white"
    >
      <div class="sidebar-container">
        
        <!-- Left Rail Navigation -->
        <div class="sidebar-rail">
          <div class="rail-logo" @click="navigateToDashboard">{{ railConfig.logo }}</div>
          
          <q-scroll-area class="rail-scroll">
            <q-list class="rail-list">
              
              <q-item
                v-for="item in railItems"
                :key="item.key"
                clickable
                v-ripple
                class="rail-item"
                :class="{ 'rail-item-active': activeRail === item.key }"
                @click="handleRailClick(item)"
              >

              
                <q-item-section class="rail-item-section">
                  <!--Parent prop-->
                  <q-icon :name="item.icon" class="rail-icon" />
                  <div class="rail-label">{{ item.label }}</div>
                </q-item-section>
              </q-item>
            </q-list>
          </q-scroll-area>
        </div>

        <!-- Right Sidebar Panel -->
        <div 
          class="sidebar-panel" 
          :class="{ 'panel-hidden': !panelOpen }"
        >
          <div class="panel-header q-pa-md">
            <div class="text-subtitle1 text-weight-medium">Projects</div>
            <q-input 
              dense 
              outlined 
              v-model="searchQuery" 
              placeholder="Search" 
              class="q-mt-sm search-input"
            >
              <template v-slot:prepend>
                <q-icon name="search" size="xs" />
              </template>
            </q-input>
          </div>

          

          <q-scroll-area class="panel-scroll">
            <q-list padding>

              <!-- Dashboard -->
              <q-item
                clickable
                v-ripple
                class="panel-item rounded-borders"
                :class="{ 'panel-item-active': activeNav === 'dashboard' }"
                @click="activeNav = 'dashboard'"
              >
                <q-item-section avatar>
                  <q-icon name="space_dashboard" />
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-weight-medium">Dashboard</q-item-label>
                </q-item-section>
              </q-item>

              <!-- Project List -->
              <q-item
                clickable
                v-ripple
                class="panel-item rounded-borders"
                @click="activeNav = 'project-list'"
              >
                <q-item-section avatar>
                  <q-icon name="list_alt" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Project List</q-item-label>
                </q-item-section>
              </q-item>

<!-- Active Projects Expansion -->
<q-expansion-item
                expand-separator
                icon="folder_open"
                label="Active Projects"
                class="active_proj q-mb"
                default-opened
              >
               <q-item
                  v-for="project in filteredProjects"
                  :key="project.id"
                  clickable
                  v-ripple
                  dense
                  class="q-pr-xl"
                  @click="console.log('Project clicked:', project.name)"
                >
                  <q-item-section avatar>
                    <q-icon name="radio_button_unchecked" size="15px" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-caption">{{ project.name }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-expansion-item>

              <!-- Client Management -->
              <q-item
                clickable
                v-ripple
                class="panel-item rounded-borders"
                @click="activeNav = 'client-management'"
              >
                <q-item-section avatar>
                  <q-icon name="groups" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Client Management</q-item-label>
                </q-item-section>
              </q-item>

              <!-- Media Library -->
               
              <q-item
                clickable
                v-ripple
                class="panel-item rounded-borders"
                @click="activeNav = 'media-library'"
              >
                <q-item-section avatar>
                  <q-icon name="perm_media" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Media Library</q-item-label>
                </q-item-section>
              </q-item>
              
            </q-list>
          </q-scroll-area>
        </div>
      </div>
    </q-drawer>

    <!-- Top Header -->
    <q-header elevated class="app-header">
      <q-toolbar class="q-px-lg">
          
        <!-- Weather Icon -->
        <q-btn 
          v-if="headerConfig.showWeather"
          flat 
          round 
          dense 
          class="q-mr-md weather-btn"
        >
          <img 
            src="~assets/rain-cloud.png"
            class="weather-icon"
            alt="Weather"
          />
        </q-btn>

        <!-- Welcome Message -->
        <div class="text-body1 text-weight-medium q-m-md welcome-text">
          {{ headerConfig.welcomeMessage }}
        </div>

        <q-space />

        <!-- Action Icons -->
        <template v-if="headerConfig.actionIcons">
          <q-btn
            v-for="action in headerConfig.actionIcons"
            :key="action.name"
            flat 
            round 
            dense 
            :icon="action.icon"
            :color="action.color || 'black-6'"
            class="q-mr-sm"
            @click="handleActionClick(action)"
          />
        </template>

        <!-- User Profile Section -->
        <div class="row items-center no-wrap user-profile">
          <q-avatar size="30px" class="q-ml-sm avatar-border">
            <img src="~assets/Person.jpg" />
          </q-avatar>

          <div class="q-ml-md">
            <div class="text-body2 text-weight-medium user-name">
              {{ userConfig.name }}
            </div>
            <div class="text-caption header-subtitle user-role">
              {{ userConfig.role }}
            </div>
          </div>

          <q-icon name="arrow_drop_down" size="20px" class="q-ml-xs" />
        </div>
      </q-toolbar>
    </q-header>

    <!-- Main Content Area -->
    <q-page-container class="app-content">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// Router and Route
const router = useRouter()
const route = useRoute()

const drawerOpen = ref(true)
const panelOpen = ref(true) // Show panel 
const activeRail = ref('projects')
const activeNav = ref('dashboard')
const searchQuery = ref('')



// Rail Configuration
const railConfig = {
  logo: 'a',
  width: 70
}

// Drawer Width Configuration
const drawerWidth = computed(() => {
  return panelOpen.value ? 280 : railConfig.width
})

// parent items for the sidebar
const railItems = [
  { 
    key: 'dashboard', 
    icon: 'dashboard', 
    label: 'Dashboard',
    route: '/dashboard',
    closeDrawer: false, // Keep drawer open
    showPanel: false
  },
  { 
    key: 'task', 
    icon: 'check_circle', 
    label: 'Tasks',
    route: '/tasks',
    closeDrawer: false, // Keep drawer open
    showPanel: false
  },
  { 
    key: 'projects', 
    icon: 'work', 
    label: 'Projects',
    route: '/',
    showPanel: false, // Hide panel when clicking projects
    closeDrawer: false // Keep drawer open
  },
  { 
    key: 'assets', 
    icon: 'folder', 
    label: 'Assets',
    route: '/assets',
    closeDrawer: false, // Keep drawer open
    showPanel: false
  },
  { 
    key: 'calendar', 
    icon: 'event', 
    label: 'Calendar',
    route: '/calendar',
    closeDrawer: false, // Keep drawer open
    showPanel: false
  },
  { 
    key: 'manpower', 
    icon: 'groups', 
    label: 'Manpower',
    closeDrawer: false, // Keep drawer open
    showPanel: false
  },
  { 
    key: 'crm', 
    icon: 'business_center', 
    label: 'CRM',
    closeDrawer: false, // Keep drawer open
    showPanel: false
  },
  { 
    key: 'treasury', 
    icon: 'account_balance', 
    label: 'Treasury',
    closeDrawer: false, // Keep drawer open
    showPanel: false
  }
]

// Projects Data
const projects = ref([
  { id: 1, name: 'Pare Mare App Development' },
  { id: 2, name: 'E-Commerce System with ...' },
  { id: 3, name: 'Shopee' },
  { id: 4, name: '123 Pass' },
  { id: 5, name: 'Shopee V2' },
  { id: 6, name: 'Pines OverTake' },
])

// Sidebar contents
const panelConfigs = {
  projects: {
    title: 'Projects',
    showSearch: true,
    searchPlaceholder: 'Search',
    navItems: [
      
      { 
        key: 'dashboard', 
        icon: 'space_dashboard', 
        label: 'Dashboard',
        bold: true
      },
       { 
        key: 'project-list', 
        icon: 'list_alt', 
        label: 'Project List' 
      },
      
      { 
        key: 'client-management', 
        icon: 'groups', 
        label: 'Client Management' 
      },
     
      { 
        key: 'media-library', 
        icon: 'perm_media', 
        label: 'Media Library' 
      }
    ],
    expansionItems: [
      {
        key: 'active-projects',
        icon: 'folder_open',
        label: 'Active Projects',
        dataKey: 'projects'
      }
      
    ]
    
  }

}

// Header Configuration
const headerConfig = {
  logo: 'a',
  title: 'Projects',
  showWeather: true,
  welcomeMessage: 'Welcome, Mr. Geer!',
  actionIcons: [
    { name: 'mail', icon: 'mail', color: 'dark-6' },
    { name: 'lightbulb', icon: 'lightbulb', color: 'black-6' },
    { name: 'image', icon: 'image', color: 'black-6' },
    { name: 'notifications', icon: 'notifications_none', color: 'black-6' }
  ]
}

// User Configuration
const userConfig = {
  name: 'Geer Solutions',
  role: 'Super Admin'
}

const filteredProjects = computed(() => {
  const query = String(searchQuery.value || '').trim().toLowerCase()
  if (!query) return projects.value
  return projects.value.filter((p) => 
    String(p.name || '').toLowerCase().includes(query)
  )
})

function handleRailClick(item) {
  // Special case: Toggle panel for projects
  if (item.key === 'projects') {
    // If already on projects, toggle the panel
    if (activeRail.value === 'projects') {
      panelOpen.value = !panelOpen.value
    } else {
      // If switching to projects, show the panel
      activeRail.value = item.key
      panelOpen.value = true
    }
  } else {
    // For other items, set active rail
    activeRail.value = item.key
    
    // Handle panel visibility
 
    const hasPanelConfig = panelConfigs[item.key] !== undefined
    
    if (item.showPanel === false) {
      //hide panel
      panelOpen.value = false
    } else if (item.showPanel === true) {
      //show panel
      panelOpen.value = true
    } else {
      // Auto-detect: show panel if config exists, hide if not
      if (hasPanelConfig) {
        panelOpen.value = true
      } else {
        panelOpen.value = false
      }
    }
  }
  
  // Handle navigation
  if (item.route) {
    router.push(item.route)
  }
  
  // Handle drawer visibility
  // By default, keep drawer open unless explicitly set to close
  if (item.closeDrawer === true) {
    drawerOpen.value = false
  } else {
    // Keep drawer open for all other cases (false or undefined)
    drawerOpen.value = true
  }
}


function navigateToDashboard() {
  router.push('/dashboard')
}

// Watch route changes to update active rail
watch(() => route.path, (newPath) => {
  if (newPath === '/dashboard') {
    activeRail.value = 'dashboard'
    panelOpen.value = false
  } else if (newPath === '/' || newPath === '/projects') {
    activeRail.value = 'projects'
  }
}, { immediate: true })

// Initialize panel visibility on mount
onMounted(() => {
  const hasPanelConfig = panelConfigs[activeRail.value] !== undefined
  
  if (hasPanelConfig && activeRail.value === 'projects') {
    panelOpen.value = true
  }
})

watch(() => activeRail.value, (newRail) => {
  const hasPanelConfig = panelConfigs[newRail] !== undefined
  const railItem = railItems.find(item => item.key === newRail)
  
  // Only auto-show panel if there's a config and no explicit showPanel setting
  if (hasPanelConfig && railItem && railItem.showPanel === undefined) {
    // For projects, we want it to show initially but hide on click
    // So we don't auto-set it here - let handleRailClick control it
  }
})

</script>

<style lang="scss">
.app-shell {
  background: #f6f7fb;
}

.app-content {
  padding: 18px;
}

@media (max-width: 768px) {
  .app-content {
    padding: 18px;
  }
}


.app-header {
  background: #FFFFFF;
}

.app-header .q-btn {
  color: #ffffff;
}

.app-header .q-icon {
  color: rgb(186, 180, 180);
}

.menu-btn {
  transition: transform 0.3s ease;
}

.header-logo-section {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-logo {
  width: 10px;
  height: 10px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  font-family: cursive;
  cursor: pointer;
  transition: all 0.2s ease;
}

.header-logo:hover {
  background: #3f51b5;
  color: white;
  transform: scale(1.05);
  cursor: pointer;
}

.header-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.weather-btn {
  padding: 0;
}

.weather-icon {
  width: 30px;
  height: 30px;
}

.welcome-text {
  color: #1654b8;
}

.user-profile {
  cursor: pointer;
}

.user-name {
  color: black;
}

.user-role {
  color: grey;
  opacity: 0.85;
}

.avatar-border {
  border: 1px solid #6765634a;
  border-radius: 100px;
}


.app-sidebar {
  box-shadow: none;
}


.sidebar-container {
  display: flex;
  height: 100%;
}


.sidebar-rail {
  width: 70px;
  border-right: 1px solid #f5f5ee;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 0;
  position: relative;
  z-index: 2;
  background: white;
}

.sidebar-rail .rail-label{
  color: #9aa4b2 !important;
}

.rail-scroll {
  flex: 1;
  width: 100%;
}

.rail-logo {
  width: 55px;
  height: 35px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #23221f;
  font-weight: 700;
  font-size: 40px;
  margin-bottom: 7px;
  font-family: cursive;
}

.rail-list {
  width: 100%;
  padding: 0;
}

.rail-item {
   width: 60px;
  min-height: 60px;
  border-radius: 14px;
  margin: 4px auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  transition: all 0.2s ease;
}
/* Default icon color */
.rail-item .q-icon {
  color: #9aa4b2;
}

/* Label ALWAYS muted */
.rail-label {
  color: #9aa4b2;
}

.rail-item-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0;
  min-width: unset;
}

.rail-item .rail-icon {
  min-width: unset;
  padding: 0;
  margin-bottom: 2px;
  font-size: 20px;
}

.rail-label {
  font-size: 10px;
  line-height: 1;
  text-align: center;
  color: #9aa4b2;
  margin-top: 2px;
}

.rail-item:hover {
  background: #f5f7ff;
}

.rail-item-active {
  background: #eef2ff;
  border-radius: 20px;
}

/* Only icon gets blue color, nothing else */
.rail-item-active .q-icon {
  color: #3f51b5;
}

/* Force all text to stay gray */
.rail-item-active *:not(.q-icon) {
  color: #9aa4b2 !important;
}

.search-input {
  border-radius: 12px;
}

.search-input .q-field__control {
  border-radius: 20px;
}


.sidebar-panel {
  flex: 1;
  min-width: 210px;
  width: 210px;
  display: flex;
  flex-direction: column;
  transition: opacity 0.3s ease, transform 0.3s ease;
  position: relative;
  z-index: 1;
  background: white;
}

.panel-hidden {
  display: none;
  width: 0;
  min-width: 0;
}

.panel-header {
  padding-bottom: 6px;
}

.panel-scroll {
  flex: 1;
  overflow: hidden;
 
}

.panel-item {
  margin: 4px 8px;
  min-height: 44px;
  transition: 1s ease;
}

.panel-item .q-icon {
  color: #9aa4b2;
}

.panel-item:hover {
  background: #f7f8ff;
}

.panel-item-active {
  background: #eef2ff;
  color: #3f51b5;
  border-radius: 25px;
}

.panel-item-active .q-icon {
  color: #3f51b5;
  border-radius: 25px;
 
}
</style>
