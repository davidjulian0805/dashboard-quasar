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
        </q-page>
       </template>

<script>
    export default {
        name: 'DashboardPage',
    }
</script>