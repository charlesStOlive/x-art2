import { submitJson } from './submitJson'

export function registerContactForm(Alpine, { animations }) {
    Alpine.data('contactForm', (options = {}) => ({
        loading: false,

        form: {
            name: '',
            email: '',
            phone: '',
            message: '',
        },

        errors: {},

        init() {
            animations.observeGroup(this.$el, {
                selector: '[data-form-animate]',
                type: 'fade-in-up',
                stagger: 120,
                rootMargin: '0px 0px -80px 0px',
            })
        },

        async submit() {
            this.loading = true
            this.errors = {}

            try {
                const result = await submitJson(
                    options.url || this.$el.action,
                    this.form,
                    options.method || 'POST'
                )

                this.$dispatch('front:notify', {
                    type: 'success',
                    message: result.message || 'Formulaire envoyé',
                    duration: 4000,
                })

                animations.play(this.$refs.successMessage, 'fade-in-up')

                this.reset()
            } catch (error) {
                this.errors = error.errors || {}

                this.$dispatch('front:notify', {
                    type: 'error',
                    message: error.message || 'Erreur lors de l’envoi',
                    duration: 5000,
                })

                animations.play(this.$el, 'shake')
            } finally {
                this.loading = false
            }
        },

        reset() {
            this.form = {
                name: '',
                email: '',
                phone: '',
                message: '',
            }
        },
    }))
}