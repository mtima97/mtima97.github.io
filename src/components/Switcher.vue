<script setup>
import { useLanguageStore } from '@/stores/language_v2.js'
import { LANGUAGES } from '@/utils/languages.js'
import { toast } from 'vue3-toastify'

const languageStore = useLanguageStore()

function updateLanguage(event) {
    let language = event.target.textContent

    if (language.toLowerCase() === languageStore.language) {
        return
    }

    switch (language) {
        case 'RU':
            languageStore.setLanguage(LANGUAGES.RU)
            break
        case 'EN':
            languageStore.setLanguage(LANGUAGES.EN)
            break
        default:
            toast.error('invalid language')
    }
}

const baseClasses = 'w3-button w3-small toolbar__button toolbar__button--language'

const vActive = (el, binding) => {
    el.classList.toggle('w3-black', binding.value)
    el.classList.toggle('w3-light-grey', !binding.value)
}
</script>

<template>
    <div>
        <button
            v-active="languageStore.isRu"
            :class="baseClasses"
            @click="updateLanguage"
            v-text="'RU'"
        ></button>

        <button
            v-active="!languageStore.isRu"
            :class="baseClasses"
            @click="updateLanguage"
            v-text="'EN'"
        ></button>
    </div>
</template>

<style scoped lang="scss">
.toolbar__button--language {
    width: 52px;

    &:first-child {
        border-radius: 4px 0 0 4px;
    }

    &:last-child {
        margin-left: -4px;
        border-left: 0;
        border-radius: 0 4px 4px 0;
    }
}
</style>
