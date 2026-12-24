import { defineStore } from 'pinia'
import conf from '@/config/api.js'
import cache from '@/utils/cache'
import { formatSalary } from '@/utils/numbers.js'
import { parseStringArray } from '@/utils/parseStringArray.js'
import { get } from 'lodash'
import { toast } from 'vue3-toastify'

export const useCvStore = defineStore('mycv', {
    state: () => ({
        cv: null,
        loading: false
    }),
    getters: {
        position(state) {
            return get(state.cv, 'experiences.0.position', '')
        },
        email(state) {
            return get(state.cv, 'resume.email')
        },
        phone(state) {
            return get(state.cv, 'resume.phone')
        },
        finance(state) {
            const salary = get(state.cv, 'resume.salary')

            return {
                salary: salary == null ? '' : formatSalary(salary),
                salary_sfx: get(state.cv, 'resume.salary_suffix')
            }
        }
    },
    actions: {
        load(language, signal) {
            if (cache.exists(`cv:${language}`)) {
                this.setCV(cache.get(`cv:${language}`))

                this.loading = false
            } else {
                this.loading = true

                fetch(`${conf.base_url}/api/v1/profile?language=${language}`, { signal })
                    .then((res) => {
                        if (!res.ok) {
                            throw new Error(`HTTP error: ${res.status}`)
                        }

                        return res.json()
                    })
                    .then((data) => {
                        this.setCV(data)
                        cache.set(`cv:${language}`, this.cv)
                    })
                    .catch((e) => {
                        if (e.name !== 'AbortError') {
                            toast.error(e.message, { position: 'bottom-right' })
                        }
                    })
                    .finally(() => {
                        if (!signal?.aborted) {
                            this.loading = false
                        }
                    })
            }
        },
        setCV(cv) {
            cv?.experiences?.forEach((e) => (e.achievement = parseStringArray(e.achievement)))
            cv?.education?.forEach((e) => (e.achievement = parseStringArray(e.achievement)))
            cv?.projects?.forEach((p) => (p.points = parseStringArray(p.points)))

            this.cv = cv
        }
    }
})
