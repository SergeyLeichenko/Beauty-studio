<script setup lang="ts">
import { Filter, RotateCcw } from "lucide-vue-next";

// Types
import type {
  ProductCategory,
  ProductFilters as ProductFiltersType,
  ProductSortOption,
} from "@/types/product";
import type { SelectOption } from "@/types/app";

const props = defineProps<{
  modelValue: ProductFiltersType;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: ProductFiltersType];
}>();

const { t } = useI18n();

const categoryOptions: SelectOption[] = [
  { label: "shop.filters.allCategories", value: "all" },
  { label: "shop.categories.shampoo", value: "shampoo" },
  { label: "shop.categories.conditioner", value: "conditioner" },
  { label: "shop.categories.mask", value: "mask" },
  { label: "shop.categories.styling", value: "styling" },
  { label: "shop.categories.care", value: "care" },
];

const sortOptions: SelectOption[] = [
  { label: "shop.filters.popular", value: "popular" },
  { label: "shop.filters.priceAsc", value: "price-asc" },
  { label: "shop.filters.priceDesc", value: "price-desc" },
  { label: "shop.filters.newest", value: "newest" },
];

const updateFilter = <K extends keyof ProductFiltersType>(
  key: K,
  value: ProductFiltersType[K],
) => {
  emit("update:modelValue", {
    ...props.modelValue,
    [key]: value,
  });
};

const resetFilters = () => {
  emit("update:modelValue", {
    category: "all",
    minPrice: 0,
    maxPrice: 10000,
    sort: "popular",
  });
};
</script>

<template>
  <section
    class="rounded-2xl border border-border bg-surface p-5 sm:p-6"
    aria-label="Product filters"
  >
    <div class="mb-5 flex items-center justify-between gap-4">
      <div class="flex items-center gap-2">
        <Filter :size="19" class="text-primary" />

        <h2 class="font-display text-lg font-semibold text-text">
          {{ t("shop.filters.title") }}
        </h2>
      </div>

      <button
        type="button"
        class="flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-primary"
        @click="resetFilters"
      >
        <RotateCcw :size="15" />
        {{ t("shop.filters.reset") }}
      </button>
    </div>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <!-- Category -->
      <LayoutFormAppSelect
        :model-value="modelValue.category"
        label="shop.filters.category"
        :options="categoryOptions"
        @update:model-value="
          updateFilter('category', $event as ProductCategory | 'all')
        "
      />

      <!-- Minimum price -->
      <LayoutFormAppInput
        :model-value="modelValue.minPrice"
        type="number"
        label="shop.filters.minPrice"
        :min="0"
        :max="modelValue.maxPrice"
        @update:model-value="
          updateFilter(
            'minPrice',
            Math.max(0, Math.min(Number($event), modelValue.maxPrice)),
          )
        "
      />

      <!-- Maximum price -->
      <LayoutAppInput
        :model-value="modelValue.maxPrice"
        type="number"
        :label="'shop.filters.maxPrice'"
        :min="0"
        :max="modelValue.maxPrice"
        @update:model-value="
          updateFilter(
            'maxPrice',
            Math.max(modelValue.minPrice, Number($event)),
          )
        "
      />
    </div>

    <!-- Sorting -->
    <div
      class="mt-6 border-t border-border pt-5 grid grid-cols-1 gap-6 md:grid-cols-3"
    >
      <LayoutAppSelect
        :model-value="modelValue.sort"
        :label="'shop.filters.sortBy'"
        :options="sortOptions"
        @update:model-value="updateFilter('sort', $event as ProductSortOption)"
      />
    </div>
    <!-- <div class="mt-6 border-t border-border pt-5">
      <label
        for="product-sort"
        class="mb-2 block text-sm font-medium text-text"
      >
        {{ t("shop.filters.sortBy") }}
      </label>

      <select
        id="product-sort"
        :value="modelValue.sort"
        class="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition-colors focus:border-primary md:max-w-xs"
        @change="
          updateFilter(
            'sort',
            ($event.target as HTMLSelectElement).value as ProductSortOption,
          )
        "
      >
        <option v-for="option in sortOptions" :key="option" :value="option">
          {{ t(sortLabels[option]) }}
        </option>
      </select>
    </div> -->
  </section>
</template>
