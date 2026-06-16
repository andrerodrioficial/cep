<template>
  <div v-if="cepData" class="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
    <h3 class="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Detalhes do Endereço</h3>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
      <div class="flex flex-col">
        <span class="text-gray-500 font-medium text-xs uppercase tracking-wider">CEP</span>
        <span class="text-gray-900 mt-1">{{ cepData.cep }}</span>
      </div>
      
      <div class="flex flex-col">
        <span class="text-gray-500 font-medium text-xs uppercase tracking-wider">Logradouro</span>
        <span class="text-gray-900 mt-1">{{ cepData.logradouro || '-' }}</span>
      </div>
      
      <div class="flex flex-col">
        <span class="text-gray-500 font-medium text-xs uppercase tracking-wider">Bairro</span>
        <span class="text-gray-900 mt-1">{{ cepData.bairro || '-' }}</span>
      </div>
      
      <div class="flex flex-col">
        <span class="text-gray-500 font-medium text-xs uppercase tracking-wider">Localidade / UF</span>
        <span class="text-gray-900 mt-1">{{ cepData.localidade }} - {{ cepData.uf }}</span>
      </div>

      <div class="flex flex-col" v-if="cepData.complemento">
        <span class="text-gray-500 font-medium text-xs uppercase tracking-wider">Complemento</span>
        <span class="text-gray-900 mt-1">{{ cepData.complemento }}</span>
      </div>

      <div class="flex flex-col" v-if="cepData.regiao">
        <span class="text-gray-500 font-medium text-xs uppercase tracking-wider">Região</span>
        <span class="text-gray-900 mt-1">{{ cepData.regiao }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ViaCepResponse } from '../types/cep';

defineProps<{
  cepData: ViaCepResponse | null;
}>();
</script>
