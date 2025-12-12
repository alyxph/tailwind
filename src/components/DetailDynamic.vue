<template>
  <navbar />
  <div class="bg-gray-50 min-h-screen pt-20">

    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Loading State -->
      <div v-if="!restaurant" class="text-center py-20">
        <p class="text-base text-gray-600">Restoran tidak ditemukan</p>
        <router-link to="/jelajahi" class="text-base text-blue-600 hover:underline mt-4 inline-block">
          Kembali ke Jelajahi
        </router-link>
      </div>

      <div v-else>
        <!-- Back Button -->
        <router-link 
          to="/jelajahi"
          class="inline-flex items-center px-4 py-2 mb-6 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Kembali
        </router-link>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <!-- Left Column - Restaurant Info & Gallery -->
        <div class="lg:col-span-2 space-y-6">

          <!-- Restaurant Header -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h1 class="text-2xl font-bold text-gray-900 mb-3">{{ restaurant.name }}</h1>
            <p class="text-base text-gray-600 leading-relaxed">{{ restaurant.description }}</p>
          </div>

          <!-- Gallery Photos -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Galeri Resto</h2>

            <div class="w-full mb-4">
              <img
                :src="mainImage"
                :alt="restaurant.name"
                class="w-full h-130 object-cover rounded-lg shadow-md mb-4"
              >
              <div class="flex gap-3 py-3 justify-center overflow-x-auto">
                <img
                  v-for="(image, index) in restaurant.gallery"
                  :key="index"
                  :src="image"
                  :alt="`Gallery ${index + 1}`"
                  @click="changeImage(image, index)"
                  :class="[
                    'w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg cursor-pointer transition duration-300 hover:opacity-100',
                    activeThumb === index ? 'opacity-100 ring-2 ring-blue-500' : 'opacity-60'
                  ]"
                >
              </div>
            </div>
            <p class="text-sm text-gray-500 text-right">{{ restaurant.gallery.length }} Foto</p>
          </div>

          <!-- Location Map -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Lokasi</h2>
            <iframe
              class="w-full rounded-lg"
              height="400"
              :src="restaurant.mapEmbed"
              style="border:0;"
            ></iframe>
          </div>

        </div>

        <!-- Right Column - Contact Info -->
        <div class="lg:col-span-1 space-y-6">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-5">Informasi Kontak</h2>

            <!-- Alamat -->
            <div class="mb-5">
              <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Alamat</h3>
              <p class="text-base text-gray-800">{{ restaurant.location }}</p>
            </div>

            <!-- Telepon -->
            <div class="mb-5">
              <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Telepon</h3>
              <a v-if="restaurant.phone !== '-'" :href="`tel:${restaurant.phone}`" class="text-base text-blue-600 hover:underline font-medium">
                {{ restaurant.phone }}
              </a>
              <p v-else class="text-base text-gray-800">Tidak tersedia</p>
            </div>

            <!-- Jam Buka -->
            <div>
              <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Jam Buka</h3>
              <p class="text-base text-gray-800">{{ restaurant.hours }}</p>
            </div>

          </div>

          <!-- Kisaran Harga Card -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-semibold text-black mb-3">Kisaran Harga</h2>
            <p class="text-xl font-bold text-black flex items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-center">{{ restaurant.price }}</p>
          </div>

          <!-- Menu Spesial Card -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Menu Spesial</h2>
            <div class="space-y-2">
              <div 
                v-for="(menu, index) in restaurant.specialMenu" 
                :key="index"
                class="flex items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <span class="text-sm font-medium text-gray-800">{{ menu }}</span>
              </div>
            </div>
          </div>

        </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import navbar from './navbar.vue'
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getRestaurantById } from '../data/restaurants.js'

const route = useRoute()
const restaurant = ref(null)
const mainImage = ref('')
const activeThumb = ref(0)

const loadRestaurant = () => {
  const id = route.params.id
  restaurant.value = getRestaurantById(id)
  if (restaurant.value && restaurant.value.gallery.length > 0) {
    mainImage.value = restaurant.value.gallery[0]
    activeThumb.value = 0
  }
}

const changeImage = (imageSrc, index) => {
  mainImage.value = imageSrc
  activeThumb.value = index
}

onMounted(() => {
  loadRestaurant()
})

// Watch for route changes (when navigating between restaurants)
watch(() => route.params.id, () => {
  loadRestaurant()
})
</script>

<style scoped>
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
</style>
