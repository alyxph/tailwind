<template>
  <div 
    class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
  >
    <!-- Restaurant Image -->
    <div class="relative h-48 overflow-hidden">
      <img
        :src="restaurant.image"
        :alt="restaurant.name"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Restaurant Info -->
    <div class="p-5">
      <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ restaurant.name }}</h3>
      <p class="text-sm text-gray-600 mb-4">{{ restaurant.price }}</p>
      <p class="text-sm text-gray-700 mb-4 line-clamp-2">{{ restaurant.description }}</p>

      <!-- Location & Time -->
      <div class="space-y-2 mb-4">
        <div class="flex items-center text-sm text-gray-600">
          <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor">
            <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 256c-35.3 0-64-28.7-64-64s28.7-64 64-64s64 28.7 64 64s-28.7 64-64 64z"/>
          </svg>
          <span>{{ restaurant.location }}</span>
        </div>
        <div class="flex items-center text-sm text-gray-600">
          <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
            <path d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"/>
          </svg>
          <span>{{ restaurant.hours }}</span>
        </div>
      </div>

      <!-- Button -->
      <router-link 
        :to="`/detail/${restaurant.id}`"
        class="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 text-center"
      >
        Lihat Detail
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  restaurant: {
    type: Object,
    required: true
  }
})
</script>
