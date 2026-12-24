<script setup>
import { useCvStore } from '@/stores/cv_v2.js'
import { useLanguageStore } from '@/stores/language_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'

const cvStore = useCvStore()
const languageStore = useLanguageStore()
</script>

<template>
    <section class="w3-container resume__section">
        <div class="resume__section-lead">
            <ResumeSectionHeading :title="languageStore.isRu ? 'Языки' : 'Languages'" />

            <ul class="resume__languages">
                <li
                    v-for="(l, i) in cvStore.cv?.proficiencies ?? []"
                    :key="i"
                    class="resume__language"
                >
                    <span class="resume__language-name">{{ l.name }}</span>
                    <span class="resume__language-level">{{ l.level }}</span>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped lang="scss">
.resume__languages {
    width: 100%;
    max-width: 420px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.resume__language {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 16px;
    padding: 6px 8px;
    border-bottom: 1px solid var(--resume-border);
}

.resume__language:last-child {
    border-bottom: 0;
}

.resume__language-name {
    font-size: 13px;
    font-weight: 600;
}

.resume__language-level {
    color: var(--resume-muted);
    font-size: 12px;
    text-align: right;
}
</style>
