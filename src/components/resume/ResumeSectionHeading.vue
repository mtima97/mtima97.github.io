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
