import { defineStore } from 'pinia'
import conf from '@/config/api.js'
import cache from '@/utils/cache'
import { formatSalary } from '@/utils/numbers.js'
import { get, cloneDeep } from 'lodash'

export const useCvStore = defineStore('mycv', {
    state: () => ({
        cv: null,
        loading: false,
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
                salary_sfx: get(state.cv, 'resume.salary_suffix'),
            }
        }
    },
    actions: {
        load(language) {
            if (cache.exists(`cv:${language}`)) {
                this.cv = cache.get(`cv:${language}`)
            } else {
                this.loading = true

                fetch(`${conf.base_url}/api/v1/profile?language=${language}`)
                    .then((res) => res.json())
                    .then((res) => this.cv = cloneDeep(res))
                    .then((res) => cache.set(`cv:${language}`, res))
                    .finally(() => (this.loading = false))
            }
        }
    }
})
