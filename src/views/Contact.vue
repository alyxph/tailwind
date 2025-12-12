<template>
  <div>
    <Navbar />
    <main class="py-14">
      <div class="max-w-screen-xl mx-auto px-4 text-gray-600 md:px-8">
        <div class="max-w-lg mx-auto space-y-3 sm:text-center mt-10">
          <h3 class="text-indigo-600 font-semibold"></h3>
          <p class="text-gray-800 text-3xl font-semibold sm:text-4xl">
            Hubungi Kami
          </p>
          <p>
            Ada pertanyaan atau saran untuk kami? Sampaikan pertanyaan atau ide Anda melalui formulir di bawah ini
          </p>
        </div>
        <div class="mt-12 max-w-lg mx-auto">
          <form @submit.prevent="handleSubmit" class="space-y-5">
            <div class="flex flex-col items-center gap-y-5 gap-x-6 [&>*]:w-full sm:flex-row">
              <div>
                <label class="font-medium">First name</label>
                <input
                  type="text"
                  required
                  class="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                />
              </div>
              <div>
                <label class="font-medium">Last name</label>
                <input
                  type="text"
                  required
                  class="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                />
              </div>
            </div>
            <div>
              <label class="font-medium">Email</label>
              <input
                type="email"
                required
                class="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
              />
            </div>
            <div>
              <label class="font-medium">Message</label>
              <textarea
                required
                class="w-full mt-2 h-36 px-3 py-2 resize-none appearance-none bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
              ></textarea>
            </div>
            <button
              type="submit"
              class="w-full px-4 py-2 text-white font-medium bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-600 rounded-lg duration-150"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </main>

    <!-- Success Popup Modal -->
    <Transition name="modal">
      <div
        v-if="showPopup"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur"
          @click="closePopup"
        ></div>

        <!-- Modal Content -->
        <div class="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all">
          <!-- Header with gradient -->
          <div class="bg-white px-6 py-8 text-center">
            <!-- Success Icon -->
            <div class="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-black mb-2">Terima Kasih!</h2>
            <p class="text-black">Pesan Anda telah berhasil dikirim</p>
          </div>

          <!-- Body -->
          <div class="px-6 py-8 text-center">
            <div class="bg-blue-50 rounded-xl p-4 mb-6">
              <p class="text-gray-700 leading-relaxed">
                Kami sangat menghargai masukan Anda. Tim kami akan segera meninjau pesan Anda dan memberikan respons secepat mungkin.
              </p>
            </div>

            <!-- Action Button -->
            <button
              @click="goToJelajahi"
              class="w-full px-6 py-4 text-white font-semibold bg-blue-600 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>Kembali Menjelajah</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '../components/navbar.vue'

const router = useRouter()
const showPopup = ref(false)

const handleSubmit = () => {
  showPopup.value = true
}

const closePopup = () => {
  showPopup.value = false
}

const goToJelajahi = () => {
  showPopup.value = false
  router.push('/jelajahi')
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.9) translateY(20px);
}

</style>
