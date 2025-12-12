<template>
  <div>
    <div 
      class="relative h-screen overflow-hidden" 
      style="
        background-image: radial-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)) , url('/balikpapan-hero.jpg');
        background-size: cover;
        background-position: center;
        clip-path: inset(10% 0 round 0);
      "
    >
      
      <section class="relative z-10">
        <div class="relative max-w-screen-xl mx-auto px-4 py-28 md:px-8 h-screen flex items-center">
          <div class="space-y-5 max-w-4xl mx-auto text-center">
            <h2
              class="text-4xl text-white font-bold mx-auto md:text-5xl"
            >
              Temukan Kuliner Terbaik di Balikpapan
            </h2>
            <p class="max-w-2xl mx-auto text-white text-lg">
              Dari jajanan pinggir jalan, restoran mewah hingga Coffee shop buat nongki cantik, temukan semua tempatnya di Balikpapan!
            </p>
            
            <!-- Search Form with Autocomplete -->
            <div class="relative max-w-xl mx-auto">
              <form
                @submit.prevent="handleSearch"
                class="flex gap-x-3"
              >
                <div class="relative flex-1">
                  <input
                    v-model="searchQuery"
                    @input="handleInput"
                    @focus="showDropdown = searchResults.length > 0"
                    @blur="hideDropdown"
                    type="text"
                    placeholder="Cari restoran, masakan, atau Kategori..."
                    class="w-full px-5 py-3 text-gray-700 bg-white focus:bg-white duration-150 outline-none rounded-lg shadow-lg"
                  />
                  
                  <!-- Search Results Dropdown -->
                  <div 
                    v-if="showDropdown && searchResults.length > 0"
                    class="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl overflow-hidden z-50"
                  >
                    <router-link
                      v-for="result in searchResults"
                      :key="result.id"
                      :to="`/detail/${result.id}`"
                      class="flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                      @mousedown.prevent="navigateToRestaurant(result.id)"
                    >
                      <img :src="result.image" :alt="result.name" class="w-12 h-12 object-cover rounded-lg">
                      <div class="text-left">
                        <p class="text-sm font-medium text-gray-900">{{ result.name }}</p>
                        <p class="text-xs text-gray-500">{{ result.category }}</p>
                      </div>
                    </router-link>
                  </div>
                  
                  <!-- No Results -->
                  <div 
                    v-if="showDropdown && searchQuery.length > 0 && searchResults.length === 0"
                    class="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl p-4 z-50"
                  >
                    <p class="text-sm text-gray-500 text-center">Tidak ada hasil untuk "{{ searchQuery }}"</p>
                  </div>
                </div>
                
                <button
                  type="submit"
                  class="flex items-center justify-center gap-x-2 py-3 px-6 text-sm text-black font-medium bg-yellow-400 hover:bg-yellow-500 active:bg-yellow-600 duration-150 rounded-lg shadow-lg"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                  Cari
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { restaurants } from '../data/restaurants.js'

const router = useRouter()
const searchQuery = ref('')
const showDropdown = ref(false)

const searchResults = computed(() => {
  if (!searchQuery.value || searchQuery.value.length < 1) return []
  
  const query = searchQuery.value.toLowerCase()
  return restaurants.filter(r => 
    r.name.toLowerCase().includes(query) ||
    r.category.toLowerCase().includes(query) ||
    r.description.toLowerCase().includes(query)
  ).slice(0, 5) // Limit to 5 results
})

const handleInput = () => {
  showDropdown.value = true
}

const hideDropdown = () => {
  setTimeout(() => {
    showDropdown.value = false
  }, 200)
}

const navigateToRestaurant = (id) => {
  showDropdown.value = false
  router.push(`/detail/${id}`)
}

const handleSearch = () => {
  if (searchResults.value.length > 0) {
    navigateToRestaurant(searchResults.value[0].id)
  } else if (searchQuery.value) {
    router.push({ path: '/jelajahi', query: { search: searchQuery.value } })
  }
}
</script>
