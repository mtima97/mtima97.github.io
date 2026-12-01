<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { useCvStore } from '@/stores/cv_v2.js'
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
    <section class="w3-container w3-margin-bottom resume-section">
        <div class="resume-section-start">
            <h3 class="w3-medium w3-border-bottom w3-padding-small resume-section-title">
                {{ languageStore.isRu ? 'Контакты' : 'Contacts' }}
            </h3>

            <ul class="contacts w3-small">
                <li v-for="(c, i) in contacts" :key="i" class="contact-item">
                    <span class="contact-label">{{ c.label }}:</span>
                    <a :href="c.link">{{ c.text }}</a>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped lang="scss">
.contacts {
    list-style: none;
    padding: 0;
    margin: 0;
}

.contact-item {
    margin-bottom: 6px;
}

.contact-label {
    color: #666;
    margin-right: 4px;
}
</style>
