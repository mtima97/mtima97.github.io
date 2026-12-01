<script setup>
import { useCvStore } from '@/stores/cv_v2.js'
import { useLanguageStore } from '@/stores/language_v2.js'
import { parseStringArray } from '@/utils/parseStringArray.js'

const languageStore = useLanguageStore()
const cvStore = useCvStore()

import { normalizeDateString } from '@/utils/numbers.js'
</script>

<template>
    <section class="w3-container w3-margin-bottom resume-section">
        <div class="w3-margin-bottom resume-entry" v-for="(e, i) in cvStore.cv?.education ?? []" :key="i">
            <h3 v-if="i === 0" class="w3-medium w3-border-bottom w3-padding-small resume-section-title">
                {{ languageStore.isRu ? 'Образование' : 'Education' }}
            </h3>

            <p class="w3-medium w3-margin-bottom">
                <strong>{{ e.university }}</strong>
            </p>

            <p class="w3-small w3-text-grey w3-margin-bottom">
                {{ normalizeDateString(e.start_date) }} &mdash; {{ normalizeDateString(e.end_date) }}
            </p>

            <ul class="w3-ul">
                <li v-for="(a, j) in parseStringArray(e.achievement)" :key="j">{{ a }}</li>
            </ul>
        </div>

        <h3 v-if="!cvStore.cv?.education?.length" class="w3-medium w3-border-bottom w3-padding-small resume-section-title">
            {{ languageStore.isRu ? 'Образование' : 'Education' }}
        </h3>
    </section>
</template>

<style scoped lang="scss"></style>
