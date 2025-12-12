<template>
  <section class="py-14 bg-white">
    <div class="max-w-screen-xl mx-auto px-4 md:px-8">
      <div class="max-w-xl mx-auto text-center">
        <h3 class="text-blue-900 text-xl font-semibold sm:text-4xl">
          Jelajahi Berdasarkan Kategori
        </h3>
        <p class="text-gray-600 mt-3">
          Temukan pengalaman kuliner yang sesuai dengan moodmu
        </p>
      </div>
      <div class="mt-12">
        <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(item, idx) in categories" :key="idx" 
              class="relative h-64 rounded-2xl overflow-hidden group cursor-pointer bg-gray-200"
              @click="navigateToCategory(item.title)">
            <!-- Background Image -->
            <img 
              :src="item.image" 
              :alt="item.title"
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            
            <!-- Dark Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/70 transition-all duration-300"></div>
            
            <!-- Text Content -->
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <h4 class="text-white text-2xl font-bold drop-shadow-lg z-10">
                {{ item.title }}
              </h4>
              <p class="text-white text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                Klik untuk melihat →
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const categories = ref([
  {
    title: "Coffee & Chill",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80"
  },
  {
    title: "Makanan Berat",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
  },
  {
    title: "Makanan Ringan",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=600&q=80"
  },
  {
    title: "Street Food",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80"
  },
  {
    title: "Family Spot",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80"
  },
  {
    title: "Makanan Sehat",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80"
  }
])

const navigateToCategory = (category) => {
  router.push({ path: '/jelajahi', query: { category } })
}
</script>

<style scoped>
li {
  transition: transform 0.3s ease;
}

li:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}
</style>

