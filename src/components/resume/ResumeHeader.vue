<script setup>
import { useCvStore } from '@/stores/cv_v2.js'
import { get, isEmpty } from 'lodash'
import { computed } from 'vue'

const cvStore = useCvStore()

const headerDetails = computed(() => {
    const details = [
        get(cvStore.cv, 'experiences.0.company', ''),
        get(cvStore.cv, 'resume.residence', '')
    ]

    return details.filter((v) => !isEmpty(v))
})
</script>

<template>
    <header class="w3-container w3-padding-16 w3-border-bottom w3-margin-bottom resume__header">
        <h1 class="resume__name">{{ cvStore.cv?.resume?.full_name }}</h1>

        <p v-if="cvStore.position" class="resume__role">{{ cvStore.position }}</p>

        <p v-if="headerDetails.length" class="resume__header-meta">
            <span v-for="(detail, i) in headerDetails" :key="i">
                {{ detail }}
                <span v-if="i < headerDetails.length - 1">&middot;</span>
            </span>
        </p>
    </header>
</template>

<style scoped lang="scss">
.resume__header {
    margin-bottom: 0 !important;
    padding: 24px 28px 17px !important;
    border-bottom: 2px solid #28675d !important;
    background: #fff;
    color: #202b2e;
    break-inside: avoid;
    page-break-inside: avoid;
}

.resume__name {
    margin: 0 0 5px;
    color: #1f3032;
    font-size: 30px !important;
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.15;
}

.resume__role {
    margin: 0 0 4px;
    color: #28675d;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.35;
}

.resume__header-meta {
    margin: 0;
    color: #5e6a6c;
    font-size: 12px;
    line-height: 1.4;
}

@media screen and (max-width: 600px) {
    .resume__header {
        padding: 20px 20px 14px !important;
    }

    .resume__name {
        font-size: 26px !important;
    }
}
</style>
