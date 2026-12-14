<script setup lang="ts">
import { Asterisk } from "lucide-vue-next";

type InputType =
  | "text"
  | "number"
  | "email"
  | "password"
  | "tel"
  | "search"
  | "date";

const props = withDefaults(
  defineProps<{
    label?: string;
    modelValue: string | number;
    type?: InputType;
    placeholder?: string;
    autocomplete?: string;
    max?: string | number;
    min?: string | number;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    id?: string;
    customClass?: string;
    error?: string;
  }>(),
  {
    type: "text",
    placeholder: "",
    disabled: false,
    required: false,
    customClass:
      "h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition-colors placeholder:text-muted focus:border-primary disabled:cursor-not-allowed disabled:opacity-60",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string | number];
}>();

const { t } = useI18n();

const inputId = computed(() => props.id || props.name || `input-${useId()}`);

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;

  emit(
    "update:modelValue",
    props.type === "number" ? Number(target.value) : target.value,
  );
};
</script>

<template>
  <div>
    <label
      v-if="label"
      :for="inputId"
      class="mb-2 flex text-sm font-medium text-text"
    >
      {{ t(label) }}
      <Asterisk v-if="required" class="text-error" :size="14" />
    </label>

    <input
      :id="inputId"
      :name="name"
      :type="type"
      :min="type === 'number' ? min : undefined"
      :max="type === 'number' ? max : undefined"
      :value="modelValue"
      :placeholder="placeholder ? t(placeholder) : ''"
      :disabled="disabled"
      :required="required"
      class="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
      :class="(customClass, { 'border-error': error })"
      @input="handleInput"
    />
  </div>
  <p v-if="error" class="mt-1.5 text-xs text-error">
    {{ error }}
  </p>
</template>
