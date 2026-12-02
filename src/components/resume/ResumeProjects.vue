<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'
import { parseStringArray } from '@/utils/parseStringArray.js'

const languageStore = useLanguageStore()
const cvStore = useCvStore()
</script>

<template>
    <section class="w3-container resume__section">
        <div class="resume__entry" v-for="(p, i) in cvStore.cv?.projects ?? []" :key="i">
            <ResumeSectionHeading
                v-if="i === 0"
                id="projects"
                :title="languageStore.isRu ? 'Проекты' : 'Projects'"
            />

            <p class="resume__entry-title">
                <a :href="p.link" target="_blank"><strong>{{ p.name }}</strong></a>
            </p>

            <ul class="resume__list">
                <li v-for="(pt, j) in parseStringArray(p.points)" :key="j">{{ pt }}</li>
            </ul>
        </div>

        <ResumeSectionHeading
            v-if="!cvStore.cv?.projects?.length"
            id="projects"
            :title="languageStore.isRu ? 'Проекты' : 'Projects'"
        />
    </section>
</template>

<style scoped lang="scss"></style>
