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
</script>

<template>
    <div>
        <button :class="[languageStore.isRu ? 'w3-black' : 'w3-light-grey', baseClasses]" @click="updateLanguage">RU</button>

        <button :class="[languageStore.isRu ? 'w3-light-grey' : 'w3-black', baseClasses]" @click="updateLanguage">EN</button>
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
