<template>
  <q-page padding>
    <div class="row">
      <div class="col-10">
        <h5>Tasks</h5>
        <div class="text-subtitle2 q-mb-md">Manage your tasks below.</div>   
      </div>

      <div class="col-12 q-mt-md">

        <q-card>
          <q-card-section>
            <!--Parent holding the data from script tasks-->
            <div v-if="tasks.length">
              <div v-for="task in tasks" :key="task.id" class="q-mb-sm">
                <!-- Listen to child events: `toggle-complete` and `delete-task` -->
                <TaskItem
                  :task="task"
                  @toggle-complete="onToggleComplete"
                  @delete-task="onDeleteTask"
                />
              </div>
            </div>

            <div v-else>
              <div class="text-center q-pa-md">No tasks. Add some.</div>
            </div>

            <!-- Adding New Task -->
            <div class="row items-center q-gutter-sm q-mt-md">

              <div class="col-auto">
                <q-input v-model="newTitle" dense placeholder="New task title" />
              </div>

              <div class="col-auto">
                <q-btn label="Add" color="primary" @click="addTask" />
              </div>
              
            </div>

          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>

                <CardWithSlots class="slots-container">
<template #header>
Task List
    </template>
                </CardWithSlots>
</template>

<script>
import TaskItem from '../components/TaskItem.vue';
import CardWithSlots from 'src/components/CardWithSlots.vue';

export default {
  name: 'TaskPage',

  components: { 
    TaskItem, CardWithSlots, 
},
  data() {
    return {
      // Parent data: list of tasks. Each task is an object (this is important)
      tasks: [
        { id: 1, title: 'Design homepage', completed: false },
        { id: 2, title: 'Fix login bug', completed: false },
        { id: 3, title: 'Write unit tests', completed: true },
      ],
      newTitle: '',
      nextId: 4,
    };
  },
  methods: {
    // Called when child emits 'toggle-complete' with the task object
    // Parent finds the task by id and updates it (demonstrates child→parent emit)
    onToggleComplete(task) {
      const t = this.tasks.find(x => x.id === task.id);
      if (t) t.completed = !t.completed;
    },

    // Called when child emits 'delete-task' with the task object
    onDeleteTask(task) {
      this.tasks = this.tasks.filter(x => x.id !== task.id);
    },

    // Simple add to let you test UI
    addTask() {
      if (!this.newTitle) return;
      this.tasks.unshift({ id: this.nextId++, title: this.newTitle, completed: false });
      this.newTitle = '';
    },
  },
};
</script>

<style scoped>

    .slots-container{
margin-left: 10px;
padding: 15px;
    }
</style>
