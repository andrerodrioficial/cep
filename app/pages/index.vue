<template>
  <div class="flex flex-col items-center justify-center min-h-[80vh] px-4">
    <div class="max-w-lg text-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
      <div class="mb-6 flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <h1 class="text-3xl font-bold text-gray-800 mb-4">Descubra o seu Endereço</h1>
      <p class="text-gray-600 mb-8 text-lg">
        Pesquise aqui o seu CEP de forma rápida, simples e detalhada.
      </p>
      
      <BaseButton @click="goToCep" class="w-full sm:w-auto text-lg px-8 py-3 shadow-md">
        Procurar CEP
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
const goToCep = () => {
  navigateTo('/cep');
};
</script>

<style scoped>
</style>
