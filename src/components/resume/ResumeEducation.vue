<script setup>
import { useCvStore } from '@/stores/cv_v2.js'
import { useLanguageStore } from '@/stores/language_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'
import { parseStringArray } from '@/utils/parseStringArray.js'
import { normalizeDateString } from '@/utils/numbers.js'

const languageStore = useLanguageStore()
const cvStore = useCvStore()

</script>

<template>
    <section class="w3-container resume__section">
        <div class="resume__entry" v-for="(e, i) in cvStore.cv?.education ?? []" :key="i">
            <ResumeSectionHeading
                v-if="i === 0"
                :title="languageStore.isRu ? 'Образование' : 'Education'"
            />

            <p class="resume__entry-title">
                <strong>{{ e.university }}</strong>
            </p>

            <p class="resume__entry-meta">
                {{ normalizeDateString(e.start_date) }} &mdash; {{ normalizeDateString(e.end_date) }}
            </p>

            <ul class="resume__list">
                <li v-for="(a, j) in parseStringArray(e.achievement)" :key="j">{{ a }}</li>
            </ul>
        </div>

        <ResumeSectionHeading
            v-if="!cvStore.cv?.education?.length"
            :title="languageStore.isRu ? 'Образование' : 'Education'"
        />
    </section>
</template>

<style scoped lang="scss"></style>
