<template>
<q-page>
<div class="row q-col-gutter-lg q-mb-lg q-ml-sm q-mt-sm">

      <div class="col-12 col-sm-6 col-md-3 col-lg-3 col-xl-3">
        <q-card class="stat-card stat-a" flat>
          <q-card-section class="stat-inner flex flex-center">
            <q-icon name="download" size="18px" class="stat-mini-icon" />
            <div class="text-h6 text-weight-bold q-ml-sm">6</div>
            <div class="text-caption text-weight-medium q-ml-sm">Outsanding Projects</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3 col-lg-3 col-xl-3">
        <q-card class="stat-card stat-b" flat>
          <q-card-section class="stat-inner">
            <q-icon name="today" size="18px" class="stat-mini-icon" />
               <div class="text-h6 text-weight-bold q-ml-sm">10</div>
            <div class="text-caption text-weight-medium q-ml-sm">Days before cut-off</div>
         
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3 col-lg-3 col-xl-3">
        <q-card class="stat-card stat-c" flat>
          <q-card-section class="stat-inner flex">
            <q-icon name="money" size="18px" class="stat-mini-icon" />
            <div class="text-h6 text-weight-bold q-ml-sm">0</div>
            <div class="text-caption text-weight-medium q-ml-sm">Leave Balance</div>
            
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3 col-lg-3 col-xl-3">
        <q-card class="stat-card stat-d" flat>
          <q-card-section class="stat-inner flex">
            <q-icon name="style " size="18px" class="stat-mini-icon" />
             <div class="text-h6 text-weight-bold q-ml-sm">0</div>
            <div class="text-caption text-weight-medium q-ml-sm">All Tasks</div>
           
          </q-card-section>
        </q-card>
      </div>

        </div>

        <!-- Active Projects Table Section -->
        <div class="q-pa-lg">
          <h6 class="q-mb-md">Active Projects</h6>
          
          <q-card flat>
            <q-table
              :rows="activeProjects"
              :columns="columns"
              row-key="id"
              flat
              bordered
            >
              <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                  <!--passes the data to dashboard link-->
                  <DashboardLink 
                    :project="props.row"
                  />
                </q-td>
              </template>
            </q-table>
          </q-card>
        </div>
        </q-page>
       </template>

<script>
  
import DashboardLink from '../components/DashboardLink.vue';

export default {
  name: 'DashboardPage',
  
  // Register the child component so we can use it in the template
  components: {
    DashboardLink,
  },
  
  // data container of all components
  data() {
    return {
      
      activeProjects: [
        { id: 1, name: 'Website Redesign', client: 'Acme Corp', deadline: '2026-02-15' },
        { id: 2, name: 'Mobile App Dev', client: 'Tech Solutions', deadline: '2026-03-20' },
        { id: 3, name: 'API Integration', client: 'Data Systems', deadline: '2026-02-28' },
        { id: 4, name: 'AI Integration', client: 'Data Systems', deadline: '2026-02-28' },
      ],
      
      
      columns: [
        { name: 'name', label: 'Project Name', field: 'name', align: 'left' },
        { name: 'client', label: 'Client', field: 'client', align: 'left' },
        { name: 'deadline', label: 'Deadline', field: 'deadline', align: 'left' },
        { name: 'actions', label: 'Actions', field: 'actions', align: 'left' },
      ],
    };
  },
  
  
};
</script>