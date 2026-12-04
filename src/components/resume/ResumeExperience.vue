<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'
import { computed } from 'vue'
import { parseStringArray } from '@/utils/parseStringArray.js'
import { normalizeDateString } from '@/utils/numbers.js'

const languageStore = useLanguageStore()
const cvStore = useCvStore()

const fallbackTxt1 = computed(() => {
    return languageStore.isRu ?
        'Полный список прошлых мест работы доступен в моём' :
        'The full list of my previous work experience is available in my'
})

const fallbackTxt2 = computed(() => {
    return languageStore.isRu ? 'профиле LinkedIn' : 'LinkedIn profile'
})

const linkedIn = 'https://www.linkedin.com/in/tmyngbay-230397/'
</script>

<template>
    <section class="w3-container resume__section">
        <div class="resume__entry" v-for="(e, i) in cvStore.cv?.experiences ?? []" :key="i">
            <ResumeSectionHeading
                v-if="i === 0"
                :title="languageStore.isRu ? 'Опыт работы' : 'Experience'"
            />

            <p class="resume__entry-title">
                <strong>{{ e.position }}</strong> &middot; <span>{{ e.company }}</span>
            </p>

            <p class="resume__entry-meta">
                {{ normalizeDateString(e.start_date) }} &mdash; {{ normalizeDateString(e.end_date) ?? (languageStore.isRu ? 'наст.время' : 'now') }} &middot; {{ e.location }}
            </p>

            <ul class="resume__list">
                <li v-for="(a, j) in parseStringArray(e.achievement)" :key="j">{{ a }}</li>
            </ul>
        </div>

        <ResumeSectionHeading
            v-if="!cvStore.cv?.experiences?.length"
            :title="languageStore.isRu ? 'Опыт работы' : 'Experience'"
        />

        <div class="resume__fallback">
            {{ fallbackTxt1 }} <a :href="linkedIn" target="_blank">{{ fallbackTxt2 }}</a>
        </div>
    </section>
</template>

<style scoped lang="scss">
.resume__fallback {
    padding: 4px 0;
    color: var(--resume-muted);
    font-size: 12px;
}
</style>
