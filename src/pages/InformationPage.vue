<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import DemoNotice from '../components/atoms/DemoNotice.vue'
import ServiceSelect from '../components/molecules/ServiceSelect.vue'
import AccountRecoveryForm from '../components/molecules/AccountRecoveryForm.vue'
import CookiePreferences from '../components/organisms/CookiePreferences.vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import ServiceTemplate from '../components/templates/ServiceTemplate.vue'
import { faqTopics, informationPages } from '../data/informationPages'
import { informationLink } from '../data/serviceNavigation'

const route = useRoute()
const article = computed(() => informationPages[String(route.params.article)] ?? informationPages.hakkimizda)
useStoreSeo(() => article.value.title)
const directory = computed(() => ['hakkimizda', 'iletisim'].includes(String(route.params.article)) ? 'corporate' : 'help')
const topic = ref('')
const choice = ref('')
const outcome = ref('')
const contactTopics = [
  { id: 'order', name: 'Örnek sipariş', message: 'Demo siparişimin hangi aşamada olduğunu görmek istiyorum.', to: { name: 'order-tracking' } },
  { id: 'store', name: 'Satış noktaları', message: 'Seçtiğim il ve ilçedeki mağazaları incelemek istiyorum.', to: { name: 'stores' } },
  { id: 'other', name: 'Diğer yardım konuları', message: 'Eğitim projesinin alışveriş özellikleri hakkında bilgi almak istiyorum.', to: informationLink('sikca-sorulan-sorular') }
]
const selectedContact = computed(() => contactTopics.find(entry => entry.id === choice.value))
const scenarioOptions = computed(() => article.value.scenario?.options.map(name => ({ id: name, name })) ?? [])
const questions = computed(() => (article.value.questions ?? []).filter(question => !topic.value || question.topic === topic.value))

watch(() => route.params.article, () => {
  topic.value = ''
  choice.value = ''
  outcome.value = ''
})

function preview() {
  if (!scenarioOptions.value.some(option => option.id === choice.value)) return
  outcome.value = article.value.scenario?.result ?? ''
}

</script>

<template>
  <MainTemplate v-if="article.recovery" compact>
    <section class="account-recovery">
      <AccountRecoveryForm />
      <RouterLink v-if="article.links?.[0]" :to="article.links[0].to">{{ article.links[0].label }}</RouterLink>
    </section>
  </MainTemplate>
  <ServiceTemplate v-else :title="article.title" :directory="directory">
    <article class="information-page">
      <DemoNotice v-if="!article.questions && !article.preferences">Gösterilen adımlar örnek senaryolardır.</DemoNotice>
      <section v-for="section in article.sections" :key="section.title" class="information-section">
        <h2>{{ section.title }}</h2>
        <p>{{ section.text }}</p>
      </section>

      <div v-if="article.questions" class="faq-article">
        <ServiceSelect v-model="topic" label="Yardım konusu" :options="faqTopics" placeholder="Tüm konular" />
        <details v-for="item in questions" :key="item.title">
          <summary>{{ item.title }}</summary>
          <p>{{ item.text }}</p>
          <RouterLink v-if="item.link" :to="item.link.to">{{ item.link.label }}</RouterLink>
        </details>
      </div>

      <form v-if="article.contact" class="service-panel contact-topics" @submit.prevent="outcome = selectedContact?.message ?? ''">
        <ServiceSelect v-model="choice" label="Konu" :options="contactTopics" @update:model-value="outcome = ''" />
        <button type="submit" class="service-action" :disabled="!selectedContact">Örnek mesajı önizle</button>
        <p v-if="outcome" role="status">{{ outcome }}</p>
        <RouterLink v-if="selectedContact" :to="selectedContact.to">İlgili sayfayı aç</RouterLink>
        <p>Resmî destek hattı · <a href="tel:+908503991903">0850 399 1903</a></p>
      </form>

      <form v-if="article.scenario" class="service-panel request-preview" @submit.prevent="preview">
        <ServiceSelect v-model="choice" :label="article.scenario.label" :options="scenarioOptions" required @update:model-value="outcome = ''" />
        <button type="submit" class="service-action" :disabled="!choice">{{ article.scenario.action }}</button>
        <p v-if="outcome" role="status"><strong>{{ choice }}</strong> · {{ outcome }}</p>
      </form>

      <CookiePreferences v-if="article.preferences" />

      <nav v-if="article.links?.length" class="information-links" aria-label="İlgili sayfalar">
        <RouterLink v-for="item in article.links" :key="item.label" :to="item.to">{{ item.label }}</RouterLink>
      </nav>
    </article>
  </ServiceTemplate>
</template>

<style scoped>
.account-recovery { display: grid; align-content: center; justify-items: center; gap: 18px; min-height: clamp(460px, 73.5vh, 700px); padding: 30px 8px; background: #141414; color: white; }
.account-recovery a { color: inherit; text-decoration: underline; }
@media (max-width: 600px) { .account-recovery { min-height: 505px; } }
.information-page { max-width: 860px; }
.information-section { margin-bottom: 20px; }
.information-section p { line-height: 1.6; }
.faq-article > :first-child { margin-bottom: 16px; }
details { padding: 14px 4px; border-top: 1px solid var(--color-border); }
details:last-child { border-bottom: 1px solid var(--color-border); }
summary { cursor: pointer; font-size: var(--text-control); line-height: var(--line-control); font-weight: var(--font-weight-semibold); }
details a, .information-links a, .contact-topics p a { text-decoration: underline; }
.information-links { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 18px; }
.request-preview, .contact-topics { display: grid; gap: 12px; justify-items: start; }
.contact-topics { max-width: 384px; }
.request-preview > :first-child, .contact-topics > :first-child { width: min(100%, 560px); }
.request-preview p, .contact-topics p { margin: 0; }
</style>
