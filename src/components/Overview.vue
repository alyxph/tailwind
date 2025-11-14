<template>
  <section class="py-14 bg-white">
    <div class="max-w-screen-xl mx-auto px-4 md:px-8">
      <div class="max-w-xl mx-auto text-center">
        <h3 class="text-gray-800 text-3xl font-semibold sm:text-4xl">
          Jelajahi Berdasarkan Kategori
        </h3>
        <p class="text-gray-600 mt-3">
          Temukan pengalaman kuliner yang sesuai dengan moodmu
        </p>
      </div>
      <div class="mt-12">
        <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(item, idx) in categories" :key="idx" 
              class="relative h-64 rounded-2xl overflow-hidden bg-blue-900 group cursor-pointer flex items-center justify-center">
            <h4 class="text-white text-3xl font-bold">
              {{ item.title }}
            </h4>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const categories = ref([
  {
    title: "Coffee & Chill"
  },
  {
    title: "Makanan Berat"
  },
  {
    title: "Makanan Ringan"
  },
  {
    title: "Street Food"
  },
  {
    title: "Family Spot"
  },
  {
    title: "Makanan Sehat"
  }
])
</script>

<style scoped>
li {
  transition: transform 0.2s;
}

li:hover {
  transform: translateY(-4px);
}
</style>
