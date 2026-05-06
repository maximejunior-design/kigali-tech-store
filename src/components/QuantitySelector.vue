<template>
  <div class="flex items-center gap-2">
    <button
      @click="decrement"
      :disabled="modelValue <= min"
      class="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
      </svg>
    </button>
    
    <input
      :value="modelValue"
      @input="updateValue($event.target.value)"
      type="number"
      :min="min"
      class="w-16 text-center border border-gray-300 rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    
    <button
      @click="increment"
      class="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
      </svg>
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Number,
    default: 1
  },
  min: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['update:modelValue'])

const increment = () => {
  const newValue = props.modelValue + 1
  emit('update:modelValue', newValue)
}

const decrement = () => {
  if (props.modelValue > props.min) {
    const newValue = props.modelValue - 1
    emit('update:modelValue', newValue)
  }
}

const updateValue = (value) => {
  const numValue = parseInt(value) || props.min
  const finalValue = Math.max(props.min, numValue)
  emit('update:modelValue', finalValue)
}
</script>
