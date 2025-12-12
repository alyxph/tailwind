<template>
  <div class="flex flex-wrap justify-center gap-3 mb-12">
    <button 
      v-for="category in categories" 
      :key="category.name"
      @click="$emit('update:selectedCategory', category.name)"
      :class="[
        'px-4 py-2.5 rounded-lg text-left transition-all duration-200 border',
        selectedCategory === category.name 
          ? 'bg-blue-50 border-blue-600 ring-1 ring-blue-600' 
          : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm'
      ]"
    >
      <div class="text-sm font-semibold mb-0.5" :class="selectedCategory === category.name ? 'text-blue-900' : 'text-gray-900'">
        {{ category.name }}
      </div>
      <div class="text-xs" :class="selectedCategory === category.name ? 'text-blue-700' : 'text-gray-500'">
        {{ category.count }} restoran
      </div>
    </button>
  </div>
</template>

<script setup>
defineProps({
  categories: {
    type: Array,
    required: true
  },
  selectedCategory: {
    type: String,
    required: true
  }
})

defineEmits(['update:selectedCategory'])
</script>
