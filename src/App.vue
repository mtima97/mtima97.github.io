<template>
    <Loader v-if="cvStore.loading" />

    <div v-else class="w3-content">
        <div class="toolbar">
            <DownloadButton v-if="cvStore.cv" />
            <Switcher class="toolbar__switcher" />
        </div>

        <Resume v-if="cvStore.cv" />
    </div>
</template>

<script setup>
import { useCvStore } from '@/stores/cv_v2.js'
import { useLanguageStore } from '@/stores/language_v2.js'
import { onBeforeMount, onWatcherCleanup, watch } from 'vue'
import Resume from '@/components/resume/Resume.vue'
import Switcher from '@/components/Switcher.vue'
import Loader from '@/components/ui/Loader.vue'
import DownloadButton from '@/components/DownloadButton.vue'

const cvStore = useCvStore()
const languageStore = useLanguageStore()

watch(
    () => languageStore.language,
    (language) => {
        if (language) {
            const controller = new AbortController()

            cvStore.load(language, controller.signal)

            onWatcherCleanup(() => controller.abort())
        }
    }
)

onBeforeMount(() => languageStore.setDefault())
</script>

<style scoped lang="scss">
.toolbar {
    max-width: 800px;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 16px auto;

    @media print {
        display: none;
    }

    &__switcher {
        margin-left: auto;
    }
}
</style>
