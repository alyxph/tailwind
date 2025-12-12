<template>
  <nav class="bg-blue-800 shadow fixed w-full z-20 top-0 start-0">
    <div class="container flex items-center justify-between p-4 md:p-6 mx-auto">
      
      <!-- Brand/Logo -->
      <router-link to="/" class="text-white">
        <span class="text-xl md:text-2xl font-bold whitespace-nowrap">KULINER BALIKPAPAN</span>
      </router-link>

      <!-- Hamburger Menu Button (Mobile) -->
      <button 
        @click="toggleMenu"
        class="md:hidden text-white p-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
        aria-label="Toggle menu"
      >
        <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>

      <!-- Desktop Navigation Links -->
      <div class="hidden md:flex items-center text-white capitalize">
        <router-link 
          to="/" 
          class="border-b-2 transition-colors duration-200 mx-1.5 sm:mx-6"
          :class="$route.path === '/' 
            ? 'text-white border-white font-semibold' 
            : 'border-transparent hover:text-white hover:border-white'"
        >
          Beranda
        </router-link>

        <router-link 
          to="/jelajahi" 
          class="border-b-2 transition-colors duration-200 mx-1.5 sm:mx-6"
          :class="$route.path === '/jelajahi' 
            ? 'text-white border-white font-semibold' 
            : 'border-transparent hover:text-white hover:border-white'"
        >
          Jelajahi
        </router-link>

        <router-link 
          to="/tentang" 
          class="border-b-2 transition-colors duration-200 mx-1.5 sm:mx-6"
          :class="$route.path === '/tentang' 
            ? 'text-white border-white font-semibold' 
            : 'border-transparent hover:text-white hover:border-white'"
        >
          Tentang
        </router-link>

        <router-link 
          to="/contact" 
          class="border-b-2 transition-colors duration-200 mx-1.5 sm:mx-6"
          :class="$route.path === '/contact' 
            ? 'text-white border-white font-semibold' 
            : 'border-transparent hover:text-white hover:border-white'"
        >
          Kontak
        </router-link>
        <router-link 
          to="/aboutme" 
          class="border-b-2 transition-colors duration-200 mx-1.5 sm:mx-6"
          :class="$route.path === '/aboutme' 
            ? 'text-white border-white font-semibold' 
            : 'border-transparent hover:text-white hover:border-white'"

        >
          Tentang Saya
        </router-link>
      </div>
    </div>

    <!-- Mobile Menu Dropdown -->
    <Transition name="slide">
      <div 
        v-if="isMenuOpen" 
        class="md:hidden bg-blue-900 border-t border-blue-700"
      >
        <div class="container mx-auto px-4 py-4 flex flex-col space-y-3">
          <router-link 
            to="/" 
            @click="closeMenu"
            class="px-4 py-3 rounded-lg text-white transition-colors duration-200"
            :class="$route.path === '/' 
              ? 'bg-blue-700 font-semibold' 
              : 'hover:bg-blue-700'"
          >
            <i class="fas fa-home mr-3"></i>Beranda
          </router-link>

          <router-link 
            to="/jelajahi" 
            @click="closeMenu"
            class="px-4 py-3 rounded-lg text-white transition-colors duration-200"
            :class="$route.path === '/jelajahi' 
              ? 'bg-blue-700 font-semibold' 
              : 'hover:bg-blue-700'"
          >
            <i class="fas fa-compass mr-3"></i>Jelajahi
          </router-link>

          <router-link 
            to="/tentang" 
            @click="closeMenu"
            class="px-4 py-3 rounded-lg text-white transition-colors duration-200"
            :class="$route.path === '/tentang' 
              ? 'bg-blue-700 font-semibold' 
              : 'hover:bg-blue-700'"
          >
            <i class="fas fa-info-circle mr-3"></i>Tentang
          </router-link>

          <router-link 
            to="/contact" 
            @click="closeMenu"
            class="px-4 py-3 rounded-lg text-white transition-colors duration-200"
            :class="$route.path === '/contact' 
              ? 'bg-blue-700 font-semibold' 
              : 'hover:bg-blue-700'"
          >
            <i class="fas fa-envelope mr-3"></i>Kontak
          </router-link>

          <router-link 
            to="/aboutme" 
            @click="closeMenu"
            class="px-4 py-3 rounded-lg text-white transition-colors duration-200"
            :class="$route.path === '/aboutme' 
              ? 'bg-blue-700 font-semibold' 
              : 'hover:bg-blue-700'"
          >
            <i class="fas fa-user mr-3"></i>Tentang Saya
          </router-link>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>