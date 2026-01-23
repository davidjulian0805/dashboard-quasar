<template>
  <div class="row items-center q-pa-md" style="border:1px solid #eee; border-radius:5px;">
    <!-- displays the data that comes from the parent(Task Page) -->
    <div class="col">
      <div :class="{'text-line-through': task.completed }">{{ task.title }}</div>
      <div class="text-caption">ID: {{ task.id }}</div>
    </div>

    <!-- Buttons for done/undo and delete   -->
    <div class="col-auto">

      <q-btn dense size="sm" color="primary" @click="$emit('toggle-complete', task)">
        {{ task.completed ? 'Undo' : 'Done' }}
      </q-btn>

      <q-btn dense size="sm" color="negative" flat @click="$emit('delete-task', task)">
        Delete
      </q-btn>
    </div>
  </div>
</template>

<script>

export default 
{
  name: 'TaskItem',
  // data received from parent via props
  props: {
    task: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.text-line-through {
  text-decoration: line-through;
}
</style>