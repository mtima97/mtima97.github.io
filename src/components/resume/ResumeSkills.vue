<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
import { computed } from 'vue'
import { get } from 'lodash'

const languageStore = useLanguageStore()
const cvStore = useCvStore()

const skills = computed(() => {
    return get(cvStore.cv, 'skills', [])
        .toSorted((a, b) => a.sort_order - b.sort_order)
})
</script>

<template>
    <section class="w3-container w3-margin-bottom resume-section">
        <div class="resume-section-start">
            <h3 class="w3-medium w3-border-bottom w3-padding-small resume-section-title">
                {{ languageStore.isRu ? 'Навыки' : 'Skills' }}
            </h3>

            <div class="w3-container container">
                <span v-for="(s, i) in skills" :key="i" class="w3-small skill-tag">
                    {{ s.name }}
                </span>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.container {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    padding-left: 0;
    padding-right: 0;
}

.skill-tag {
    padding: 4px 8px;
    border: 1px solid #ddd;
    border-radius: 3px;
    background-color: #f7f7f7;
}
</style>
