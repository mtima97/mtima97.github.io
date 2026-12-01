<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
import { parseStringArray } from '@/utils/parseStringArray.js'

const languageStore = useLanguageStore()
const cvStore = useCvStore()
</script>

<template>
    <section class="w3-container w3-margin-bottom resume-section">
        <div class="w3-margin-bottom resume-entry" v-for="(p, i) in cvStore.cv?.projects ?? []" :key="i">
            <h3 v-if="i === 0" id="projects" class="w3-medium w3-border-bottom w3-padding-small resume-section-title">
                {{ languageStore.isRu ? 'Проекты' : 'Projects' }}
            </h3>

            <p class="w3-medium w3-margin-bottom">
                <a :href="p.link" target="_blank"><strong>{{ p.name }}</strong></a>
            </p>

            <ul class="w3-ul">
                <li v-for="(pt, j) in parseStringArray(p.points)" :key="j">{{ pt }}</li>
            </ul>
        </div>

        <h3 v-if="!cvStore.cv?.projects?.length" id="projects" class="w3-medium w3-border-bottom w3-padding-small resume-section-title">
            {{ languageStore.isRu ? 'Проекты' : 'Projects' }}
        </h3>
    </section>
</template>

<style scoped lang="scss"></style>
