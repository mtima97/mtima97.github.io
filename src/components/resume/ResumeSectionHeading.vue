<script setup>
defineProps({
    title: {
        type: String,
        required: true
    },
    id: {
        type: String,
        default: undefined
    }
})
</script>

<template>
    <h3 :id="id" class="resume__section-title">{{ title }}</h3>
</template>

<style scoped lang="scss">
.resume__section-title {
    padding: 0 0 5px;
    margin: 0 0 9px;
    border-bottom: 1px solid var(--resume-border);
    color: var(--resume-accent);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1.3;
    text-transform: uppercase;
    break-after: avoid;
    page-break-after: avoid;
}
</style>
