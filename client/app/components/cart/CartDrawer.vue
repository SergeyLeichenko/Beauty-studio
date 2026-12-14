<script setup lang="ts">
import { X, ShoppingBag } from "lucide-vue-next";
import CartEmpty from "./CartEmpty.vue";

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  close: [];
}>();

const { t, locale } = useI18n();
const localePath = useLocalePath();

const cartStore = useCartStore();

const formatPrice = (price: number) => {
  return new Intl.NumberFormat(locale.value === "uk" ? "uk-UA" : "en-US", {
    style: "currency",
    currency: "UAH",
    maximumFractionDigits: 0,
  }).format(price);
};

const closeDrawer = () => {
  emit("close");
};

const checkout = () => {
  closeDrawer();
  navigateTo(localePath("/checkout"));
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});

watch(
  () => props.open,
  (isOpen) => {
    if (import.meta.client) {
      document.body.style.overflow = isOpen ? "hidden" : "";
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = "";
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition name="cart-overlay">
      <div v-if="open" class="fixed inset-0 z-[100] flex justify-end">
        <!-- Overlay -->
        <button
          type="button"
          class="absolute inset-0 cursor-default bg-black/40 backdrop-blur-[2px]"
          :aria-label="t('shop.cart.close')"
          @click="closeDrawer"
        />

        <!-- Drawer -->
        <Transition name="cart-drawer">
          <aside
            class="relative z-10 flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
            role="dialog"
            aria-modal="true"
            :aria-label="t('shop.cart.title')"
          >
            <!-- Header -->
            <div
              class="flex items-center justify-between border-b border-border px-6 py-5"
            >
              <div class="flex items-center gap-3">
                <ShoppingBag :size="22" class="text-primary" />

                <h2 class="font-display text-xl font-semibold text-text">
                  {{ t("shop.cart.title") }}
                </h2>

                <span
                  class="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-2 text-xs font-medium text-white"
                >
                  {{ cartStore.totalItems }}
                </span>
              </div>

              <button
                type="button"
                :aria-label="t('shop.cart.close')"
                class="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-surface-alt hover:text-text"
                @click="closeDrawer"
              >
                <X :size="21" />
              </button>
            </div>

            <!-- Empty state -->
            <CartEmpty v-if="cartStore.isEmpty" @close="closeDrawer" />

            <!-- Cart items -->
            <div v-else class="flex-1 space-y-1 overflow-y-auto px-6">
              <div
                v-for="item in cartStore.items"
                :key="item.product.id"
                class="flex gap-4 border-border py-5"
              >
                <CartItem
                  :item="item"
                  @increase="cartStore.increaseQuantity(item.product.id)"
                  @decrease="cartStore.decreaseQuantity(item.product.id)"
                  @remove="cartStore.removeFromCart(item.product.id)"
                />
              </div>

              <div class="border-b border-border pb-3">
                <LayoutAppButton
                  :name="'shop.clearCart'"
                  :rounded="'rounded-full'"
                  :text-color="'text-text'"
                  :custom-class="'flex w-full justify-center border border-border bg-transparent  hover:border-primary hover:text-white'"
                  @action="cartStore.clearCart()"
                />
              </div>
            </div>

            <!-- Footer -->
            <div
              v-if="!cartStore.isEmpty"
              class="border-t border-border bg-surface px-6 py-6"
            >
              <div class="mb-5 flex items-center justify-between">
                <span class="text-sm text-text-secondary">
                  {{ t("shop.cart.total") }}
                </span>

                <span class="text-2xl font-semibold text-text">
                  {{ formatPrice(cartStore.totalPrice) }}
                </span>
              </div>

              <LayoutAppButton
                :name="'shop.cart.checkout'"
                :rounded="'rounded-full'"
                :custom-class="'flex justify-center min-h-12 w-full px-6 py-3 font-medium text-3xl'"
                @action="checkout"
              />
            </div>
          </aside>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cart-overlay-enter-active,
.cart-overlay-leave-active {
  transition: opacity 0.3s ease;
}

.cart-overlay-enter-from,
.cart-overlay-leave-to {
  opacity: 0;
}

.cart-drawer-enter-active,
.cart-drawer-leave-active {
  transition: transform 0.3s ease;
}

.cart-drawer-enter-from,
.cart-drawer-leave-to {
  transform: translateX(100%);
}
</style>
