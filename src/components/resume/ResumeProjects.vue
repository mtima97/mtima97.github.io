<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'
import { computed } from 'vue'

const languageStore = useLanguageStore()
const cvStore = useCvStore()

const title = computed(() => (languageStore.isRu ? 'Проекты' : 'Projects'))
</script>

<template>
    <section class="w3-container resume__section">
        <div class="resume__entry" v-for="(p, i) in cvStore.cv?.projects ?? []" :key="i">
            <ResumeSectionHeading v-if="i === 0" id="projects" :title="title" />

            <p class="resume__entry-title">
                <!-- prettier-ignore -->
                <a :href="p.link" target="_blank">
                    <strong>{{ p.name }}</strong>
                </a>
            </p>

            <ul class="resume__list">
                <li v-for="(pt, j) in p.points" :key="j">{{ pt }}</li>
            </ul>
        </div>

        <ResumeSectionHeading v-if="!cvStore.cv?.projects?.length" id="projects" :title="title" />
    </section>
</template>
