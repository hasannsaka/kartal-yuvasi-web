<script setup lang="ts">
defineProps({
  printName: String,
  printNumber: [String, Number],
  white: Boolean
})
</script>

<template>
  <div class="jersey-print" :class="{ 'white-print': white }" aria-hidden="true">
    <span class="print-number">{{ printNumber }}</span>
    <span class="print-name">{{ printName }}</span>
  </div>
</template>

<style scoped>
.jersey-print {
  position: absolute;
  top: var(--jersey-print-top, 29%);
  left: 50%;
  transform: translateX(-50%);
  width: 55%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(3px, 1.8cqw, 9px);
  color: #171717;
  pointer-events: none;
  font-family: Impact, 'Arial Black', sans-serif;
}

.print-number {
  font-size: clamp(34px, 19cqw, 110px);
  font-weight: 900;
  line-height: 1;
  white-space: nowrap;
  -webkit-text-stroke: .65px white;
}

.print-name {
  max-width: 100%;
  font-size: clamp(11px, 4.4cqw, 28px);
  font-weight: 900;
  text-align: center;
  line-height: 1.05;
  letter-spacing: .045em;
  overflow-wrap: anywhere;
}

.white-print {
  color: white;
}

.white-print .print-number {
  -webkit-text-stroke: .65px #171717;
}
</style>
