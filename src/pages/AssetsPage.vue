<template>
  <q-page padding>
    <div class="row q-col-gutter-lg">
      
      <!-- Task using props -->
      <div class="col-12 col-md-6">
        <h5 class="title">Tasks using Props</h5>
        <p class="text-caption">Passing task data DOWN via props</p>
        
        <div v-for="task in projectTasks" :key="task.id" class="table-task q-mb-sm">
          <TaskItem class="ítem-tasks"
            :task="task"
            @toggle-complete="handleTaskToggle"
            @delete-task="handleTaskDelete"
          />
        </div>
      </div>

        <!-- Card with slots -->
      <div class="col-12 col-md-6">
        <h5 class="title-slots">Slots from CardWithSlots</h5>
      

        <!--Content of 1st card using slots -->
        <CardWithSlots class="slots-container">
          <!-- Header slot -->  
          <template #header>
            Project Overview
          </template>

          <!-- Default content slot -->
          <div>
            <p><strong>Status:</strong> In Progress</p>
            <p><strong>Team:</strong> 5 developers</p>
            <p><strong>Budget:</strong> $50,000</p>
          </div>

          <!-- Footer slot -->
          <template #footer>
            <q-btn label="Edit" color="primary" size="sm" />
            <q-btn label="Archive" color="warning" size="sm" />
            <q-btn label="Delete" color="negative" size="sm" />
          </template>
        </CardWithSlots>

        <!-- Content of 2nd card using slots -->
        <CardWithSlots class="slots-container">
          <!-- Header slot -->
          <template v-slot:header>
            Dev Goals
          </template>

         
          <ul>
            <li><strong>Launch new feature</strong></li>
            <li><strong>Improve performance</strong></li>
            <li><strong>Fix bugs</strong></li>
          </ul>

          <!-- Footer slot -->
          <template v-slot:footer>
            <q-btn label="View More" color="info" size="sm" />
          </template>
        </CardWithSlots>

        <!-- Content of 3rd card using slots -->
        <CardWithSlots class="slots-container">
          <template v-slot:header>
            Budget Info
          </template>

          <div class="row">
            <div class="col">Allocated: $50,000</div>
            <div class="col">Spent: $25,000</div>
            <div class="col">Remaining: $25,000</div>
          </div>
        </CardWithSlots>

            <CardWithSlots class="slots-container">
<template v-slot:header>
            Team Members
            </template>

            <div><ul>
                <li><strong>John Doe</strong></li>
                <li><strong>Jane Smith</strong></li>
                <li><strong>Mike Johnson</strong></li>
            </ul>
        </div>
                </CardWithSlots>
      </div>

    </div>
  </q-page>
</template>

<script>

import TaskItem from '../components/TaskItem.vue';
import CardWithSlots from '../components/CardWithSlots.vue';

export default {

  name: 'AssetsPage',
  components: { 
    TaskItem,
    CardWithSlots,
  },
  data() {
    return {
      projectTasks: [
        { id: 1, title: 'Setup database', completed: false },
        { id: 2, title: 'Deploy to server', completed: false },
        { id: 3, title: 'UI fix', completed: false },
      ],
    };
  },
  methods: {
    handleTaskToggle(task) {
   
      const t = this.projectTasks.find(x => x.id === task.id);
      if (t) t.completed = !t.completed;
    },
    handleTaskDelete(task) {
      this.projectTasks = this.projectTasks.filter(x => x.id !== task.id);
    },
  },
};


</script>

<style scoped>

.title {
  margin-bottom: 10px;
  margin-top: 15px;
}

.title-slots {
  margin-bottom: 10px;
  margin-top: 25px;
}

.table-task {
  border: 5px solid #b90707;
  border-radius: 15px;
  padding: 30px;
 margin-top: 10px;
 
}

.table-task:hover {
  box-shadow: 2px 6px 12px rgba(143, 1, 1, 0.3);
  transition: 0.3s;
transform: translateY(-2px);
}


.slots-container{
    margin-top: 35px;
    margin-bottom: 20px;
}

.slots-container:hover{
    box-shadow: 1 4px 8px rgba(0, 0, 0, 0.2);
    transition: 0.3s;
    transform: translateY(-2px);
}

</style>