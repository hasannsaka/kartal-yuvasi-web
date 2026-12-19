<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import ServiceSelect from '../components/molecules/ServiceSelect.vue'
import AccountRecoveryForm from '../components/organisms/AccountRecoveryForm.vue'
import ContactForm from '../components/organisms/ContactForm.vue'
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

      <ContactForm v-if="article.contact" />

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
details a, .information-links a { text-decoration: underline; }
.information-links { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 18px; }
.request-preview { display: grid; gap: 12px; justify-items: start; }
.contact-topics { max-width: 384px; }
.request-preview > :first-child { width: min(100%, 560px); }
.request-preview p { margin: 0; }
</style>
