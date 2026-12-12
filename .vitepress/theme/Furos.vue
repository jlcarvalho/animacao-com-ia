<script setup>
// Os furos do papel de animador, com o número do quadro: aqui, o número da aula.
import { computed } from 'vue';
import { useData } from 'vitepress';
import { data as aulas } from './aulas.data.mjs';
const { page } = useData();
const n = computed(() => page.value.relativePath.match(/^aulas\/(\d+)/)?.[1]);
</script>

<template>
  <div class="furos" aria-hidden="true">
    <i class="rasgo" /><i class="furo" /><i class="rasgo" />
    <span v-if="n" class="quadro">aula {{ n }} / {{ aulas.length - 1 }}</span>
  </div>
</template>
