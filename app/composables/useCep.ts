import { ref } from 'vue';
import type { ViaCepResponse } from '../types/cep';

export const useCep = () => {
  const data = ref<ViaCepResponse | null>(null);
  const addressResults = ref<ViaCepResponse[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchCep = async (cep: string) => {
    addressResults.value = [];
    const cleanCep = cep.replace(/\D/g, '');
    
    if (cleanCep.length !== 8) {
      error.value = 'CEP inválido. Deve conter 8 dígitos.';
      data.value = null;
      return;
    }

    loading.value = true;
    error.value = null;

    try {
      const response = await $fetch<ViaCepResponse>(`https://viacep.com.br/ws/${cleanCep}/json/`);
      
      if (response.erro) {
        error.value = 'CEP não encontrado.';
        data.value = null;
      } else {
        data.value = response;
      }
    } catch (e) {
      error.value = 'Erro ao buscar o CEP. Tente novamente mais tarde.';
      data.value = null;
    } finally {
      loading.value = false;
    }
  };

  const fetchByAddress = async (uf: string, city: string, street: string) => {
    data.value = null;
    
    if (!uf || !city || !street || uf.length !== 2 || street.length < 3) {
      error.value = 'Preencha corretamente: UF (2 letras), Cidade e Logradouro (mín. 3 letras).';
      addressResults.value = [];
      return;
    }

    loading.value = true;
    error.value = null;

    try {
      // Formato da API: viacep.com.br/ws/RS/Porto Alegre/Domingos/json/
      const response = await $fetch<ViaCepResponse[]>(`https://viacep.com.br/ws/${uf}/${city}/${street}/json/`);
      
      if (Array.isArray(response) && response.length > 0) {
        addressResults.value = response;
      } else {
        error.value = 'Nenhum endereço encontrado com esses dados.';
        addressResults.value = [];
      }
    } catch (e) {
      error.value = 'Erro ao buscar o endereço. Tente novamente mais tarde.';
      addressResults.value = [];
    } finally {
      loading.value = false;
    }
  };

  const clear = () => {
    data.value = null;
    addressResults.value = [];
    error.value = null;
  };

  return {
    data,
    addressResults,
    loading,
    error,
    fetchCep,
    fetchByAddress,
    clear,
  };
};
