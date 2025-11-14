<template>
  <div>
    <div class="bg-blue-900">
      <section class="relative">
        <div class="relative z-10 max-w-screen-xl mx-auto px-4 py-28 md:px-8">
          <div class="space-y-5 max-w-4xl mx-auto text-center">
            <h2
              class="text-4xl text-white font-extrabold mx-auto md:text-5xl"
            >
              Temukan Kuliner Terbaik di Balikpapan
            </h2>
            <p class="max-w-2xl mx-auto text-gray-400">
              Jelajahi berbagai pilihan restoran, warung, dan kafe terbaik di Kota Balikpapan. Dari makanan tradisional hingga kuliner modern.
            </p>
            <form
              @submit.prevent
              class="justify-center items-center gap-x-3 sm:flex"
            >
              <input
                type="text"
                placeholder="Cari restoran, masakan, atau Kategori..."
                class="w-full px-20 py-2.5 text-gray-400 bg-white focus:bg-white duration-150 outline-none rounded-lg shadow sm:max-w-sm sm:w-auto"
              />
              <button
                class="flex items-center justify-center gap-x-2 py-2.5 px-4 mt-3 w-full text-sm text-white font-medium bg-sky-500 hover:bg-sky-400 active:bg-sky-600 duration-150 rounded-lg sm:mt-0 sm:w-auto"
              >
                Cari
              </button>
            </form>
          </div>
        </div>
        <div
          class="absolute inset-0 m-auto max-w-xs h-[357px] blur-[118px] sm:max-w-md md:max-w-lg"
          style="
            background: linear-gradient(
              106.89deg,
              rgba(192, 132, 252, 0.11) 15.73%,
              rgba(14, 165, 233, 0.41) 15.74%,
              rgba(232, 121, 249, 0.26) 56.49%,
              rgba(79, 70, 229, 0.4) 115.91%
            );
          "
        ></div>
      </section>
    </div>
  </div>
</template>

<script setup>
</script>