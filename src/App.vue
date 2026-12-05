<template>
    <Loader v-if="cvStore.loading" />

	<div v-else class="w3-content">
        <div class="toolbar">
            <DownloadButton />
            <Switcher />
        </div>

        <Resume />
    </div>
</template>

<script setup>
import { useCvStore } from '@/stores/cv_v2.js'

const cvStore = useCvStore()

import Switcher from '@/components/Switcher.vue'
import Resume from '@/components/resume/Resume.vue'
import Loader from '@/components/ui/Loader.vue'
import DownloadButton from '@/components/DownloadButton.vue'
</script>

<style scoped lang="scss">
@use "sass:map";
@use "@/assets/base";

.toolbar {
    max-width: 800px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin: 16px auto;

    @media screen and (max-width: map.get(base.$breakpoints, mobile)) {
        justify-content: flex-end;
    }
}

@media print {
    .toolbar {
        display: none;
    }
}
</style>
