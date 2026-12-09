<script setup lang="ts">
import { Filter, RotateCcw } from "lucide-vue-next";
import type {
  ProductCategory,
  ProductFilters as ProductFiltersType,
  ProductSortOption,
} from "@/types/product";

const props = defineProps<{
  modelValue: ProductFiltersType;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: ProductFiltersType];
}>();

const { t } = useI18n();

const categories: (ProductCategory | "all")[] = [
  "all",
  "shampoo",
  "conditioner",
  "mask",
  "styling",
  "care",
];

const sortOptions: ProductSortOption[] = [
  "popular",
  "price-asc",
  "price-desc",
  "newest",
];

const categoryLabels: Record<string, string> = {
  all: "shop.filters.allCategories",
  shampoo: "shop.categories.shampoo",
  conditioner: "shop.categories.conditioner",
  mask: "shop.categories.mask",
  styling: "shop.categories.styling",
  care: "shop.categories.care",
};

const sortLabels: Record<ProductSortOption, string> = {
  popular: "shop.filters.popular",
  "price-asc": "shop.filters.priceAsc",
  "price-desc": "shop.filters.priceDesc",
  newest: "shop.filters.newest",
};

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
      <div>
        <label
          for="product-category"
          class="mb-2 block text-sm font-medium text-text"
        >
          {{ t("shop.filters.category") }}
        </label>

        <select
          id="product-category"
          :value="modelValue.category"
          class="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition-colors focus:border-primary"
          @change="
            updateFilter(
              'category',
              ($event.target as HTMLSelectElement).value as
                | ProductCategory
                | 'all',
            )
          "
        >
          <option
            v-for="category in categories"
            :key="category"
            :value="category"
          >
            {{ t(categoryLabels[category]) }}
          </option>
        </select>
      </div>

      <!-- Minimum price -->
      <div>
        <label for="min-price" class="mb-2 block text-sm font-medium text-text">
          {{ t("shop.filters.minPrice") }}
        </label>

        <input
          id="min-price"
          type="number"
          min="0"
          :max="modelValue.maxPrice"
          :value="modelValue.minPrice"
          class="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition-colors focus:border-primary"
          @change="
            updateFilter(
              'minPrice',
              Math.max(
                0,
                Math.min(
                  Number(($event.target as HTMLInputElement).value),
                  modelValue.maxPrice,
                ),
              ),
            )
          "
        />
      </div>

      <!-- Maximum price -->
      <div>
        <label for="max-price" class="mb-2 block text-sm font-medium text-text">
          {{ t("shop.filters.maxPrice") }}
        </label>

        <input
          id="max-price"
          type="number"
          min="0"
          :value="modelValue.maxPrice"
          class="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition-colors focus:border-primary"
          @change="
            updateFilter(
              'maxPrice',
              Math.max(
                modelValue.minPrice,
                Number(($event.target as HTMLInputElement).value),
              ),
            )
          "
        />
      </div>
    </div>

    <!-- Sorting -->
    <div class="mt-6 border-t border-border pt-5">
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
    </div>
  </section>
</template>
