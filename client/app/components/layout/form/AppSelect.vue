<script setup lang="ts">
import { Asterisk } from "lucide-vue-next";

interface SelectOption {
  label: string;
  value: string | number;
  translate?: boolean;
}

withDefaults(
  defineProps<{
    id?: string;
    label?: string;
    options: SelectOption[];
    modelValue: string | number;
    placeholder?: string;
    error?: string;
    disabled?: boolean;
    required?: boolean;
  }>(),
  {
    placeholder: "",
    error: "",
    disabled: false,
    required: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string | number];
}>();

const { t } = useI18n();

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  emit("update:modelValue", target.value);
};
</script>

<template>
  <div>
    <label
      v-if="label"
      :for="id"
      class="mb-2 flex text-sm font-medium text-text"
    >
      {{ t(label) }}
      <Asterisk v-if="required" class="text-error" :size="14" />
    </label>

    <select
      :id="id"
      :value="modelValue"
      :disabled="disabled"
      class="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
      :class="{ 'border-error': error }"
      @change="handleChange"
    >
      <option v-if="placeholder" value="" disabled>
        {{ t(placeholder) }}
      </option>

      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.translate === false ? option.label : t(option.label) }}
      </option>
    </select>

    <p v-if="error" class="mt-1.5 text-xs text-error">
      {{ error }}
    </p>
  </div>
</template>
