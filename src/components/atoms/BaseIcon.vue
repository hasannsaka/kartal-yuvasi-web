<script setup lang="ts">
defineProps({
  name: String,
  size: {
    type: Number,
    default: 24
  }
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- Arama ikonu -->
    <g v-if="name === 'search'">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M16 16L22 22" />
    </g>

    <!-- Kullanıcı ikonu -->
    <g v-else-if="name === 'user'">
      <circle cx="12" cy="6" r="4" fill="currentColor" />
      <path d="M4 22V18a8 8 0 0 1 16 0v4Z" />
      <path d="M9 15V22M15 15V22" />
    </g>

    <!-- Sepet ikonu -->
    <g v-else-if="name === 'bag'">
      <rect x="4" y="8" width="16" height="14" />
      <path d="M8 8V5a4 4 0 0 1 8 0v3" />
      <path d="M8 12V19M12 12V19M16 12V19" />
    </g>

    <!-- Bayrak ikonu -->
    <g v-else-if="name === 'flag'">
      <path d="M3 22V2" />
      <rect x="3" y="2" width="18" height="12" />
      <path
        d="M3 2h6v6H3zM15 2h6v6h-6zM9 8h6v6H9z"
        fill="currentColor"
        stroke="none"
      />
    </g>

    <!-- Hediye kartı ikonu -->
    <g v-else-if="name === 'gift'">
      <rect x="2" y="5" width="20" height="14" rx="1" />
      <path d="M2 11H22M10 5V19" />
      <path d="M10 11Q2 3 6 5Q10 4 10 11" />
      <path d="M10 11Q18 3 14 5Q10 4 10 11" />
    </g>

    <!-- Kapatma ikonu -->
    <g v-else-if="name === 'close'">
      <path d="M5 5L19 19M19 5L5 19" />
    </g>

    <g v-else-if="name === 'menu'">
      <path d="M3 6H21M3 12H21M3 18H21" />
    </g>

    <path v-else-if="name === 'heart'" d="M12 21S3 16 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 7-9 12-9 12Z" />
    <g v-else-if="name === 'pin'">
      <path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </g>

    <g v-else-if="name === 'delivery'">
      <path d="M2 5h13v12H2zM15 9h4l3 4v4h-7M2 17h2M20 17h2" />
      <circle cx="6" cy="18" r="2" fill="white" />
      <circle cx="18" cy="18" r="2" fill="white" />
    </g>
    <path v-else-if="name === 'receipt'" d="M5 3h14v18l-4-2-3 2-3-2-4 2V3Zm3 5h8m-8 4h8m-8 4h5" />
    <path v-else-if="name === 'credit-card'" d="M3 6h18v12H3zM3 10h18m-15 4h4" />
    <path v-else-if="name === 'checkout-building'" d="m3 7 9-4 9 4v14H3Zm5 2v9m4-11v11m4-9v9" />
    <g v-else-if="name === 'checkout-summary'">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 8v8m4-10v12m4-10v8" />
    </g>
    <path v-else-if="name === 'chat'" d="M21 11a8 8 0 0 1-8 8H7l-4 3v-6a8 8 0 0 1 7-13h3a8 8 0 0 1 8 8Z M8 11h8" />
    <path v-else-if="name === 'filter'" d="M3 6h18M6 12h12m-8 6h4" />
    <path v-else-if="name === 'chevron-left'" d="m15 5-7 7 7 7" />
    <path v-else-if="name === 'chevron-right'" d="m9 5 7 7-7 7" />
    <path v-else-if="name === 'jersey'" d="m8 4-6 3 2 5 3-1v9h10v-9l3 1 2-5-6-3a4 4 0 0 1-8 0Z" />
    <path v-else-if="name === 'pitch'" d="M3 5h18v14H3zm9 0v14M3 9h4v6H3m18-6h-4v6h4m-6-3a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z" />
    <path v-else-if="name === 'stadium'" d="M3 9a9 4 0 1 0 18 0 9 4 0 1 0-18 0Zm0 0v6a9 4 0 0 0 18 0V9M8 13v5m8-5v5" />
    <path v-else-if="name === 'camera'" d="M3 7h4l2-3h6l2 3h4v13H3zm12 6a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z" />
    <path v-else-if="name === 'star'" d="m12 3 2.6 5.4 6 .8-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.8Z" />
    <path v-else-if="name === 'factory'" d="M3 20h18V9l-6 4V9l-6 4V5H5L3 20Z m4-3h2m3 0h2m3 0h2" />
    <path v-else-if="name === 'fabric'" d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5" />
    <path v-else-if="name === 'plus'" d="M12 5v14M5 12h14" />
    <path v-else-if="name === 'minus'" d="M5 12h14" />
    <g v-else-if="name === 'folder-search'" stroke="none">
      <path fill="#1c1c1c" d="M2 4h7l2 2h10v14H2z" />
      <path fill="#505050" d="M5 7h18l-3 13H2z" />
      <path fill="#fff" d="m7 10-1 7h2l1-7zm4 0-1 7h2l1-7zm4 0-1 7h2l1-7z" />
    </g>
    <path v-else-if="name === 'grid-two'" d="M4 8h6v8H4zM14 8h6v8h-6z" />
    <path v-else-if="name === 'grid-three'" d="M3 8h4v8H3zM10 8h4v8h-4zM17 8h4v8h-4z" />
    <path v-else-if="name === 'chevron-down'" d="m5 9 7 7 7-7" />
    <path v-else-if="name === 'expand'" d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" />
  </svg>
</template>
