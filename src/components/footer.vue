<template>
  <div class="border-t-2 border-black"></div>
  <footer class="w-full bg-blue-700 py-8">
    <div class="max-w-screen-xl mx-auto px-4">
      <div class="flex flex-row flex-wrap items-center justify-center gap-y-6 gap-x-12 text-center md:justify-between">
        <p class="text-center text-white font-normal">
          Kuliner Balikpapan
      </p>

        <ul class="flex flex-wrap items-center gap-y-2 gap-x-8">
          <li>
            <router-link
              to="/"
              class="text-white font-normal transition-colors hover:text-blue-300 focus:text-blue-300"
            >
              Beranda
            </router-link>
          </li>
          <li>
            <router-link 
              to="/jelajahi" 
              class="text-white font-normal transition-colors hover:text-blue-300 focus:text-blue-300"
            >
              Jelajahi
            </router-link>
          </li>
          <li>
            <router-link 
              to="/tentang" 
              class="text-white font-normal transition-colors hover:text-blue-300 focus:text-blue-300"
            >
              Tentang
            </router-link>
          </li>
          <li>
            <router-link 
              to="/contact" 
              class="text-white font-normal transition-colors hover:text-blue-300 focus:text-blue-300"
            >
              Kontak
            </router-link>
          </li>
          <li>
            <router-link 
              to="/aboutme" 
              class="text-white font-normal transition-colors hover:text-blue-300 focus:text-blue-300"
            >
              Tentang Saya
            </router-link>
          </li>
        </ul>
      </div>
      <hr class="my-8 border-blue-300" />
      <p class="text-center text-white font-normal">
        &copy; 2023 Material Tailwind
      </p>
    </div>
  </footer>
</template>

<script setup>
</script>