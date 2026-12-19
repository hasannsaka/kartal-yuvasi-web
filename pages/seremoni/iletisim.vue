<script setup lang="ts">
import CeremonyHeader from '~/src/components/organisms/CeremonyHeader.vue'
import ContactForm from '~/src/components/organisms/ContactForm.vue'
import MainTemplate from '~/src/components/templates/MainTemplate.vue'
import '~/src/assets/fonts/ceremony-fonts.css'

definePageMeta({ name: 'ceremony-contact' })
useStoreSeo('Seremoni iletişim')
</script>

<template>
  <MainTemplate compact>
    <template #header><CeremonyHeader /></template>
    <section class="ceremony-contact">
      <h1>İletişim</h1>
      <div class="ceremony-contact-body"><ContactForm ceremony /></div>
    </section>
  </MainTemplate>
</template>

<style scoped>
.ceremony-contact { font-family: 'DM Sans', Arial, sans-serif; background: #f5f5f4; }
.ceremony-contact h1 { display: grid; place-items: center; margin: 0; padding: 32px 16px; min-height: clamp(145px, 19vw, 270px); background: #090909; color: #fff; font: 600 clamp(36px, 4.3vw, 62px)/1.1 'Inter Tight', Arial, sans-serif; }
.ceremony-contact-body { max-width: 1250px; margin: auto; padding: clamp(32px, 7vw, 96px) 20px; }
</style>
