<template>
  <q-page class="dashboard-page">
    <div class="row q-col-gutter-lg q-mb-lg justify-end">

      
      <div class="col-12 col-sm-6 col-md-3 col-lg-3">
        <q-card class="stat-card stat-a" flat>
          <q-card-section class="stat-inner flex flex-center">
            <q-icon name="article" size="18px" class="stat-mini-icon" />
            <div class="text-h6 text-weight-bold q-ml-sm">6</div>
            <div class="text-caption text-weight-medium q-ml-sm">Total Projects</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3 col-lg-3">
        <q-card class="stat-card stat-b" flat>
          <q-card-section class="stat-inner">
            <q-icon name="folder" size="18px" class="stat-mini-icon" />
               <div class="text-h6 text-weight-bold q-ml-sm">10</div>
            <div class="text-caption text-weight-medium q-ml-sm">Active Projects</div>
         </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3 col-lg-3">
        <q-card class="stat-card stat-c" flat>
          <q-card-section class="stat-inner flex">
            <q-icon name="format_list_bulleted" size="18px" class="stat-mini-icon" />
            <div class="text-h6 text-weight-bold q-ml-sm">0</div>
            <div class="text-caption text-weight-medium q-ml-sm">Completed</div>
            
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3 col-lg-3">
        <q-card class="stat-card stat-d" flat>
          <q-card-section class="stat-inner flex">
            <q-icon name="visibility" size="18px" class="stat-mini-icon" />
             <div class="text-h6 text-weight-bold q-ml-sm">0</div>
            <div class="text-caption text-weight-medium q-ml-sm">Pending</div>
           
          </q-card-section>
        </q-card>
        </div>
      </div>
      
   

    <q-card class="table-card" flat>
      <q-card class="row items-center q-pa-md">
        <div class="text-h6 text-weight-bold">Recent Projects</div>
        <q-space />
        <q-btn rounded unelevated color="primary" label="New Project" icon="add" style="border-radius: 50px;" />
      </q-card>
      <q-separator />

      <!-- projects table -->
      <q-table
        flat
        :rows="rows"
        :columns="columns"
        row-key="id"
        hide-bottom
        class="recent-table"
      >
        <template v-slot:body-cell-status="props">
          <q-td :props="props">
            <q-badge color="grey-3" text-color="grey-8" class="q-px-sm q-py-xs rounded-borders">
              {{ props.value }}
            </q-badge>
          </q-td>
        </template>

        <template v-slot:body-cell-actions="props">
          <q-td :props="props" >
            <q-btn flat dense round icon="edit" size="sm" class="q-mr-sm" />
            <q-btn flat dense round icon="delete" size="sm" />
          </q-td>
        </template>
        
      </q-table>
      <q-card-section class="row items-center justify-end">
        <div class="text-caption text-grey-7">
          <span class="q-ml-md">1-5 of 5</span>
          <q-btn flat round dense icon="chevron_left" color="grey-7" size="sm" class="q-ml-sm" />
          <q-btn flat round dense icon="chevron_right" color="grey-7" size="sm" />
        </div>
      </q-card-section>
    </q-card>

    <q-page-sticky position="bottom-right" :offset="[18, 0.5]">
      <div class="row items-center">
        <q-btn round unelevated color="primary" icon="chat" size="md" class="chat q-mr-sm" />
        <q-btn round unelevated color="primary" icon="add" size="md" class="add"/>
      </div>
    </q-page-sticky>
  </q-page>
</template>

<script setup>
// Table column definitions for Recent Projects table
const columns = [
  { name: 'project', label: 'Project Name', field: 'project', align: 'left' },    
  { name: 'client', label: 'Client', field: 'client', align: 'left' },    
  { name: 'status', label: 'Status', field: 'status', align: 'left' },       
  { name: 'endDate', label: 'End Date', field: 'endDate', align: 'left' },  
  { name: 'actions', label: 'Actions', field: 'actions', align: 'left' },   
]

// data for recent projects
const rows = [
  {
    id: 1,
    project: 'Pare Mare App Development',    
    client: 'No Client',                   
    status: 'PROJECT',                   
    endDate: 'October 31, 2025',          
  },
  {
    id: 2,
    project: 'E-Commerce System with Multi-Level Marketing Platform', 
    client: 'No Client',                   
    status: 'PROJECT',                   
    endDate: 'October 31, 2025',          
  },
  {
    id: 3,
    project: 'Shopee',                   
    client: 'No Client',                   
    status: 'PROJECT',                  
    endDate: 'October 31, 2025',          
  },
  {
    id: 4,
    project: '123 Pass',
    client: 'No Client',
    status: 'PROJECT',
    endDate: 'October 31, 2025',
  },
  {
    id: 5,
    project: 'Shopee V2',
    client: 'No Client',
    status: 'PROJECT',
    endDate: 'October 31, 2025',
  },
]
</script>

<style lang="scss">

.dashboard-page {
  width: 102%;
  margin: 0 auto;
  padding:  16px;
 
}




@media (max-width: 768px) {
  .dashboard-page {
    padding: 0 16px;
  }
}

.stat-mini-icon {
  color: #111111;
  margin-bottom: 10px;
}

.stat-card {
  border-radius: 18px;
  border: 1px solid #eef0f5;
  height: 100%;
  

}


.table-card {
  border-radius: 18px;
  border: 1px solid #eef0f5;
  width: 100%;
  

  
}

@media (max-width: 768px) {
  .table-card {
    border-radius: 12px;
   width: 102%;
  }
}

.stat-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 18px;
}

.stat-icon {
  border-radius: 12px;
  background: #f0f0f0;
  padding: 8px;
   
}


.stat-a  {
  background: #E0ECF8;

}

.stat-a .stat-mini-icon {
  background-color: #1976d2;
  color: white;
  padding: 12px 24px;
  border-radius: 20px;
}

.stat-b {
  background: #E8E3F9;
}

.stat-b .stat-mini-icon {
  background-color: #7c1496;
  color: white;
  padding: 12px 24px;
  border-radius: 20px;
}

.stat-c {
  background: #CEEFEB;
}

.stat-c .stat-mini-icon {
  background-color: #179668;
  color: white;
  padding: 12px 24px;
  border-radius: 20px;
}

.stat-d {
  background: #E0ECF8;


}

.stat-d .stat-mini-icon {
  color: white;
  background-color: #1976d2;
  padding: 12px 24px;
  border-radius: 20px;
  
}

.table-card {
  border-radius: 20px;
  border: 1px solid #eef0f5;
  padding: 16px;
  margin-right: 20px;
}

.table-card .q-card__section {
  padding: 18px;
  
}

.recent-table thead tr th {
  font-size: 12px;
  color: #8592a3;
  font-weight: 600;
}

.recent-table tbody tr td {
  font-size: 13px;
}

.recent-table tbody tr {
  height: 52px;
}

.recent-table tbody tr:hover {
  background: #fafbff;
}
</style>
