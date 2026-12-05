<script setup>
import { useCvStore } from '@/stores/cv_v2.js'
import { useLanguageStore } from '@/stores/language_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'
import { get } from 'lodash'
import { computed } from 'vue'

const cvStore = useCvStore()
const languageStore = useLanguageStore()

const title = computed(() => {
    return languageStore.isRu ? 'Желаемая зарплата' : 'Expected salary'
})
</script>

<template>
    <section class="w3-container resume__section">
        <div class="resume__section-lead">
            <ResumeSectionHeading :title="languageStore.isRu ? 'Обо мне' : 'About Me'" />

            <p class="w3-small resume__summary-text">{{ get(cvStore.cv, 'resume.summary') }}</p>
        </div>

        <p class="w3-small w3-text-grey resume__salary" :title="title">
            {{ cvStore.finance.salary }} {{ cvStore.finance.salary_sfx }}
        </p>
    </section>
</template>

<style scoped lang="scss">
.resume__summary-text {
    margin: 0 0 8px;
    font-size: 14px !important;
    line-height: 1.5;
}

.resume__salary {
    margin: 0;
    font-size: 13px !important;
}
</style>
