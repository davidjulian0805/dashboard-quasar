<template>

<div>

    <CardWithSlots>
        <template v-slot:header>
            Calendar Overview
        </template>

            </CardWithSlots>
</div>
</template>

<script>
import CardWithSlots from 'src/components/CardWithSlots.vue';


export default {
  name: 'CalendarPage',
  
  components: {
    CardWithSlots,
 
  },
};

</script>

<style scoped>
</style>