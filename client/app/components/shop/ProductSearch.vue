
<script setup lang="ts">
import { Search } from "lucide-vue-next";

const props = withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
  }>(),
  {
    placeholder: "",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const { t } = useI18n();

const searchInput = ref(props.modelValue);

let debounceTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => props.modelValue,
  (value) => {
    if (value !== searchInput.value) {
      searchInput.value = value;
    }
  },
);

watch(searchInput, (value) => {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  debounceTimer = setTimeout(() => {
    emit("update:modelValue", value.trim());
  }, 400);
});

const clearSearch = () => {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = undefined;
  }

  searchInput.value = "";
  emit("update:modelValue", "");
};

onBeforeUnmount(() => {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }
});
</script>

<template>
  <div class="relative w-full">
    <Search
      :size="20"
      class="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-muted"
    />

    <LayoutFormAppInput
      id="product-search"
      v-model="searchInput"
      type="search"
      :placeholder="placeholder || t('shop.search.placeholder')"
      :custom-class="'h-12 w-full rounded-full border border-border bg-surface py-3 pl-12 pr-12 text-sm text-text outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10'"
    />

    <button
      v-if="searchInput"
      type="button"
      :aria-label="t('shop.search.clear')"
      class="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-muted transition-colors hover:text-text"
      @click="clearSearch"
    >
    </button>
  </div>
</template>
