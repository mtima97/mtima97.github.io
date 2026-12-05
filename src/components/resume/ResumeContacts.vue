<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
import ResumeSectionHeading from '@/components/resume/ResumeSectionHeading.vue'
import { computed } from 'vue'

const languageStore = useLanguageStore()
const cvStore = useCvStore()

const contacts = computed(() => {
    return [
        {
            label: languageStore.isRu ? 'Почта' : 'Email',
            link:  `mailto:${cvStore.email}`,
            text:  cvStore.email,
        },
        {
            label: languageStore.isRu ? 'Телефон' : 'Phone',
            link:  `tel:${cvStore.phone}`,
            text:  cvStore.phone,
        },
    ]
})
</script>

<template>
    <section class="w3-container resume__section">
        <div class="resume__section-lead">
            <ResumeSectionHeading :title="languageStore.isRu ? 'Контакты' : 'Contacts'" />

            <ul class="resume__contacts w3-small">
                <li v-for="(c, i) in contacts" :key="i" class="resume__contact">
                    <span class="resume__contact-label">{{ c.label }}:</span>
                    <a :href="c.link">{{ c.text }}</a>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped lang="scss">
.resume__contacts {
    display: flex;
    flex-wrap: wrap;
    gap: 5px 18px;
    list-style: none;
    padding: 0;
    margin: 0;
    font-size: 13px !important;
}

.resume__contact {
    margin: 0;
    font-size: 13px;
}

.resume__contact-label {
    color: var(--resume-muted);
    margin-right: 3px;
}
</style>
