<script setup lang="ts">
import { siteName } from '../../data/siteIdentity'
import TopBarLink from '../molecules/TopBarLink.vue'
import { useRouter } from 'vue-router'
import { categoryLocation } from '../../data/categories'

defineProps({ quantity: { type: Number, required: true }, accountOpen: Boolean })
const router = useRouter()
defineEmits(['open-cart', 'open-account'])
</script>

<template>
  <div class="top-bar">

    <span class="description">
      {{ siteName }}
    </span>

    <div class="right-section">

      <div class="information-links">

        <TopBarLink
          text="SATIŞ NOKTALARI"
          icon="flag"
          @click="router.push({ name: 'stores' })"
        />

        <TopBarLink
          text="SİPARİŞ TAKİP"
          @click="router.push({ name: 'order-tracking' })"
        />

        <TopBarLink
          text="HEDİYE KARTI"
          icon="gift"
          @click="router.push(categoryLocation('hediye-karti'))"
        />

      </div>

      <div class="account-links">

        <TopBarLink
          class="account-trigger"
          text="Hesabım"
          icon="user"
          :iconRight="true"
          aria-haspopup="dialog"
          :aria-expanded="accountOpen"
          @click="$emit('open-account')"
        />

        <div class="cart-trigger">

          <TopBarLink
            :text="quantity + ' ÜRÜN'"
            icon="bag"
            :iconRight="true"
            :aria-label="'Sepetim, ' + quantity + ' ürün'"
            @click="$emit('open-cart')"
          />

        </div>

      </div>

    </div>

  </div>

</template>

<style scoped>
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--header-top-height);
  padding: 0 32px 0 56px;
  background: var(--color-white);
  border-bottom: 1px solid #eeeeee;
}

.description {
  color: #999999;
  font-size: 14px;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 100px;
}

.information-links,
.account-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.cart-trigger {
  cursor: pointer;
}

.cart-trigger :deep(button) {
  cursor: pointer;
}

@media (max-width: 1100px) {
  .top-bar {
    padding: 0 clamp(8px, 3vw, 24px);
    gap: 12px;
  }

  .right-section,
  .information-links,
  .account-links {
    gap: 12px;
  }
}

</style>
