<template>
  <section class="px-4 pt-32 pb-12 bg-gray-50">
    <div class="max-w-screen-xl mx-auto">
      
      <!-- Header Section -->
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Jelajahi Restoran</h2>
        <p class="text-gray-600">Jelajahi restoran berdasarkan kategori yang Anda sukai</p>
      </div>

      <!-- Category Tabs -->
      <div class="flex flex-wrap justify-center gap-3 mb-12">
        <button 
          v-for="category in categories" 
          :key="category.name"
          @click="selectedCategory = category.name"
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

      <!-- Category Description -->
      <div class="mb-8">
        <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ selectedCategory }}</h3>
        <p class="text-gray-600">Ditemukan {{ getFilteredRestaurants().length }} restoran dalam kategori ini</p>
      </div>

      <!-- Restaurant Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div 
          v-for="restaurant in getFilteredRestaurants()" 
          :key="restaurant.id"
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

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const selectedCategory = ref('Semua Resto')

// Handle URL query parameter for category filter
onMounted(() => {
  if (route.query.category) {
    selectedCategory.value = route.query.category
  }
})

// Watch for route changes
watch(() => route.query.category, (newCategory) => {
  if (newCategory) {
    selectedCategory.value = newCategory
  }
})

const categories = [
  { name: 'Semua Resto', count: 6 },
  { name: 'Coffee & Chill', count: 1 },
  { name: 'Makanan Berat', count: 1 },
  { name: 'Street Food', count: 1 },
  { name: 'Family Spot', count: 1 },
  { name: 'Makanan Ringan', count: 1 },
  { name: 'Makanan Sehat', count: 1 }
]

const restaurants = [
  {
    id: 1,
    name: 'Salome Cap Noah',
    category: 'Street Food',
    price: 'Rp 2.000 - 25.000',
    description: 'Salome terkenal di Balikpapan! Nikmati pental premium yang lembut dan penuh rasa daging.',
    location: 'Jl. Letjen Suprapto No. 12, Balikpapan Tri',
    hours: '10:00 - 22:00',
    image: 'https://lh3.googleusercontent.com/p/AF1QipN814CWQvUNbKHKK-7uRasGHoVREwxz8MmKYsKh=s1360-w1360-h1020-rw'
  },
  {
    id: 2,
    name: 'Restoran Kepiting Dandito',
    category: 'Makanan Berat',
    price: 'Rp 75.000 - 200.000',
    description: 'Restoran seafood dengan kepiting saus padang yang legendaris dan hidangan laut segar lainnya.',
    location: 'Jl. Jenderal Sudirman, Balikpapan Kota',
    hours: '11:00 - 22:00',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6FYvfZEPWUD5OeEplsxZOBUW37clsrqf8Wg&s'
  },
  {
    id: 3,
    name: 'Kopi Hitam Manis',
    category: 'Coffee & Chill',
    price: 'Rp 15.000 - 45.000',
    description: 'Tempat nongkrong asik dengan kopi specialty dan suasana nyaman untuk bersantai.',
    location: 'Jl. Marsma Iswahyudi, Balikpapan Kota',
    hours: '08:00 - 23:00',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaKzS-k6L1p2tNSCo0rL5BlIRPGGYC6nSILQ&s'
  },
  {
    id: 4,
    name: 'Rumah Makan Torani MT Haryono',
    category: 'Family Spot',
    price: 'Rp 25.000 - 80.000',
    description: 'Tempat makan keluarga dengan suasana nyaman, area bermain anak, dan menu beragam untuk semua usia.',
    location: 'Jl. MT Haryono RT 30 No 10, Damai, Kec. Balikpapan',
    hours: '10:00 - 23:00',
    image: 'https://asset.tribunnews.com/xFn7rmjFYYQ0Wy0z24RQuAmSntQ=/1200x800/filters:quality(30):format(webp):focal(0.5x0.5:0.5x0.5)/kaltim/foto/bank/originals/20251031-RM-Torani.jpg'
  },
  {
    id: 5,
    name: 'Kanas',
    category: 'Makanan Ringan',
    price: 'Rp 5.000 - 30.000',
    description: 'Aneka cemilan kekinian dari gorengan crispy hingga dimsum fresh. Cocok untuk ngemil santai.',
    location: 'Jl. Ahmad Yani No. 88, Balikpapan',
    hours: '10:00 - 22:00',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSytltIu5EQAf_HJAc058Eg-WCLvBgfRsZ79buFE94uRZsDF3GvzteqwZDu3zOPP0DKWvEUhsQewQs7Wcjx_0c2GfuLu0L77UoTw8lkBELj8Kg1xcgucM8aTvmnfOWsiC4ccEtKBbdBU_bLC=s1360-w1360-h1020-rw'
  },
  {
    id: 6,
    name: 'Bee Fit Balikpapan',
    category: 'Makanan Sehat',
    price: 'Rp 35.000 - 75.000',
    description: 'Menu sehat dengan salad segar, smoothie bowl, dan berbagai pilihan makanan rendah kalori.',
    location: 'Jl. Soekarno Hatta No. 22, Balikpapan',
    hours: '08:00 - 20:00',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxixeP2l_mhdm0b4uEB6ljmoTYMqrz69PfqNfyHRW4fCZIpOmXnGGb3_za-PS3Dtei2gD7SQiDJIKnIjFs2cJPBv72Bxz_j7dcN9_CA8-Ztno9o-Qy8vZc36vgaGvc95kF68Y6H=s1360-w1360-h1020-rw'
  }
]

const getFilteredRestaurants = () => {
  if (selectedCategory.value === 'Semua Resto') {
    return restaurants
  }
  return restaurants.filter(r => r.category === selectedCategory.value)
}
</script>