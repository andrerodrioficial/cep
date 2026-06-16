<template>
  <div class="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
    <h1 class="text-2xl font-bold mb-6 text-gray-800">Busca de Endereço e CEP</h1>

    <!-- Toggle tipo de busca -->
    <div class="flex gap-6 mb-6 border-b pb-4">
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="radio" v-model="searchType" value="cep" class="w-4 h-4 text-blue-600 focus:ring-blue-500" />
        <span class="text-gray-700 font-medium">Por CEP</span>
      </label>
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="radio" v-model="searchType" value="address" class="w-4 h-4 text-blue-600 focus:ring-blue-500" />
        <span class="text-gray-700 font-medium">Por Nome da Rua</span>
      </label>
    </div>

    <div class="flex flex-col gap-4">
      <!-- Busca por CEP -->
      <template v-if="searchType === 'cep'">
        <BaseInput 
          v-model="cepInput" 
          label="Digite o CEP" 
          placeholder="Ex: 01001-000"
          @keyup.enter="handleSearchCep"
        />
        <BaseButton class="w-full" @click="handleSearchCep" :disabled="loading">
          {{ loading ? 'Buscando...' : 'Buscar CEP' }}
        </BaseButton>
      </template>

      <!-- Busca por Endereço -->
      <template v-else>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="md:col-span-1">
            <BaseInput 
              v-model="addressInput.uf" 
              label="UF" 
              placeholder="Ex: SP" 
              maxlength="2"
            />
          </div>
          <div class="md:col-span-3">
            <BaseInput 
              v-model="addressInput.city" 
              label="Cidade" 
              placeholder="Ex: São Paulo" 
            />
          </div>
          <div class="md:col-span-4">
            <BaseInput 
              v-model="addressInput.street" 
              label="Logradouro (Rua, Avenida...)" 
              placeholder="Ex: Praça da Sé" 
              @keyup.enter="handleSearchAddress"
            />
          </div>
        </div>
        <BaseButton class="w-full" @click="handleSearchAddress" :disabled="loading">
          {{ loading ? 'Buscando...' : 'Buscar Endereço' }}
        </BaseButton>
      </template>

      <!-- Mensagem de erro -->
      <p v-if="error" class="text-red-500 text-sm font-medium mt-1">{{ error }}</p>
    </div>

    <!-- Resultados para CEP único -->
    <div v-if="data" class="mt-6">
      <CepDetails :cep-data="data" />
    </div>

    <!-- Resultados para Busca por Endereço (Retorna Array) -->
    <div v-if="addressResults.length > 0" class="mt-8">
      <h2 class="text-lg font-bold text-gray-800 mb-4 border-b pb-2">
        Resultados Encontrados ({{ addressResults.length }})
      </h2>
      <div class="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-2">
        <CepDetails 
          v-for="(result, index) in addressResults" 
          :key="index" 
          :cep-data="result" 
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useCep } from '../composables/useCep';

const searchType = ref<'cep' | 'address'>('cep');

const cepInput = ref('');
const addressInput = ref({
  uf: '',
  city: '',
  street: ''
});

const { data, addressResults, loading, error, fetchCep, fetchByAddress } = useCep();

const handleSearchCep = async () => {
  if (cepInput.value) {
    await fetchCep(cepInput.value);
  }
};

const handleSearchAddress = async () => {
  const { uf, city, street } = addressInput.value;
  if (uf && city && street) {
    await fetchByAddress(uf, city, street);
  }
};
</script>

<style scoped>
/* Scrollbar customizada opcional para a lista */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #f1f1f1; 
  border-radius: 4px;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1; 
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8; 
}
</style>
