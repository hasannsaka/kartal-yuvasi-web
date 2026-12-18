<script setup lang="ts">
defineProps({
  message: { type: String, required: true }
})

defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <div class="warning-toast" role="alert">
      <span>{{ message }}</span>
      <button type="button" aria-label="Uyarıyı kapat" @click="$emit('close')">×</button>
    </div>
  </Teleport>
</template>

<style scoped>
.warning-toast {
  position: fixed;
  right: 20px;
  bottom: 30px;
  z-index: 10001;
  background: #212529;
  color: white;
  padding: 20px;
  width: 300px;
  max-width: calc(100vw - 40px);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  box-shadow: 0 4px 15px #0003;
}

.warning-toast button {
  background: transparent;
  color: white;
  border: none;
  font-size: 22px;
  cursor: pointer;
}
</style>
