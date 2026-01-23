<template>
  <div class="flex gap-sm">
    <!-- Accept button -->
    <q-btn
      class="btn-postive"
      color="positive"
      label="Accept"
      size="sm"
    />
   
    <!-- Reject button -->
    <q-btn
      class="btn-negative"
      color="negative"
      label="Reject"
      size="sm"      
    />
  </div>
</template>

<script>
export default {
  name: 'DashboardLink',
  
 //handles data coming from parent in the dashboard page
  props: {
    project: {
      type: Object,  
      required: true, 
    }
   
  },
  
 
}
</script>

<style lang="scss">


</style>