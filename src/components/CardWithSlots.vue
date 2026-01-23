<template>
  <q-card class="custom-card q-mb-md">
    <!-- SLOT 1: Header section -->
    <q-card-section class="card-header">
      <slot name="header">
        Default Header  <!-- Fallback if parent doesn't provide header -->
      </slot>
    </q-card-section>

    <!-- SLOT 2: Content section (default slot) -->
    <q-card-section class="card-content">
      <slot>
        Default Content  <!-- Fallback if parent doesn't provide content -->
      </slot>
    </q-card-section>

    <!-- SLOT 3: Footer/Actions section -->
    <q-card-section class="card-footer">
      <slot name="footer">
        Default Footer  <!-- Fallback if parent doesn't provide footer -->
      </slot>
    </q-card-section>
    
  </q-card>
</template>

<script>
export default {
  name: 'CardWithSlots',
};
</script>

<style scoped>
.custom-card {
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: bold;
  border-radius: 6px 6px 0 0;
}

.card-content {
  padding: 20px;
  background: #f9f9f9;
}

.card-footer {
  background: #f0f0f0;
  border-top: 1px solid #e0e0e0;
  display: flex;
  gap: 8px;
}
</style>
