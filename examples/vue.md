# Using arabic-helpers-js with Vue 3

This example shows how to format Egyptian pounds, Arabic dates and plural labels in a Vue component.

## Install

In an existing Vue 3 project, run:

```bash
npm install @mohmad-dev/arabic-helpers-js
```

## Product summary

Replace `src/App.vue` with:

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import {
  formatEgp,
  formatArabicDate,
  pluralLabel,
} from "@mohmad-dev/arabic-helpers-js";

const count = ref(5);
const forms = {
  zero: "لا منتجات",
  one: "منتج واحد",
  two: "منتجان",
  few: "منتجات",
  many: "منتجًا",
  other: "منتج",
};

const price = formatEgp(1250, { arabicDigits: true });
const date = formatArabicDate(new Date(2026, 11, 25), {
  arabicDigits: true,
});
const items = computed(() =>
  pluralLabel(count.value, forms, { arabicDigits: true }),
);
</script>

<template>
  <main lang="ar" dir="rtl">
    <h1>ملخص المنتجات</h1>
    <p>السعر: {{ price }}</p>
    <p>التاريخ: {{ date }}</p>
    <p>{{ items }}</p>
    <button type="button" @click="count++">
      إضافة منتج
    </button>
  </main>
</template>
```

Clicking the button updates the Arabic plural label automatically.