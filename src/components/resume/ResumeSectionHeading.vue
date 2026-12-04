<script setup>
defineProps({
    title: {
        type: String,
        required: true,
    },
    id: {
        type: String,
        default: undefined,
    },
})
</script>

<template>
    <h3 :id="id" class="resume__section-title">
        {{ title }}
    </h3>
</template>

<style scoped lang="scss">
.resume__section-title {
    padding: 4px 0 6px;
    margin: 0 0 10px;
    border-bottom: 1px solid var(--resume-accent);
    color: var(--resume-accent);
    font-size: 17px;
    font-weight: 600;
    line-height: 1.3;
    break-after: avoid;
    page-break-after: avoid;
}
</style>
