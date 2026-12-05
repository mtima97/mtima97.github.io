<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'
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
    <section class="w3-container resume__section">
        <div class="resume__section-lead">
            <ResumeSectionHeading :title="languageStore.isRu ? 'Навыки' : 'Skills'" />

            <div class="resume__skills-list">
                <span v-for="(s, i) in skills" :key="i" class="resume__skill-tag">
                    {{ s.name }}
                </span>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.resume__skills-list {
    display: flex;
    gap: 5px;
    flex-wrap: wrap;
}

.resume__skill-tag {
    padding: 4px 8px;
    border: 1px solid #d8e2de;
    border-radius: 3px;
    background: #fff;
    color: #344e4a;
    font-size: 12px;
}

@media print {
    .resume__skill-tag {
        background: #fff;
    }
}
</style>
