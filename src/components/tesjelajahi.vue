<template>
  <section class="px-4 pt-32 pb-12 bg-gray-50">
    <div class="max-w-screen-xl mx-auto">
      
      <!-- Header Section -->
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Jelajahi Restoran</h2>
        <p class="text-gray-600">Jelajahi restoran berdasarkan kategori yang Anda sukai</p>
      </div>

      <!-- Filter Category Component -->
      <FilterCategory 
        :categories="categories"
        :selectedCategory="selectedCategory"
        @update:selectedCategory="selectedCategory = $event"
      />

      <!-- Category Description -->
      <div class="mb-8">
        <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ selectedCategory }}</h3>
        <p class="text-gray-600">Ditemukan {{ getFilteredRestaurants().length }} restoran dalam kategori ini</p>
      </div>

      <!-- Restaurant Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <RestaurantCard 
          v-for="restaurant in getFilteredRestaurants()" 
          :key="restaurant.id"
          :restaurant="restaurant"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import FilterCategory from './FilterCategory.vue'
import RestaurantCard from './RestaurantCard.vue'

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