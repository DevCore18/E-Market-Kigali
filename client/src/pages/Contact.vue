
<template>
  <div class="bg-gray-50 min-h-screen">
    <section class="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-20 px-4 text-center">
      <h1 class="text-4xl font-black mb-3">Contact Us</h1>
      <p class="text-blue-100 text-lg">We're here to help — reach out any time</p>
    </section>

    <section class="max-w-5xl mx-auto px-4 py-16">
      <div class="grid md:grid-cols-3 gap-8">
        <!-- Form -->
        <div class="md:col-span-2 bg-white rounded-2xl shadow-sm p-8">
          <h2 class="text-xl font-black text-gray-900 mb-6">Send a Message</h2>
          <div v-if="sent" class="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl font-semibold text-sm">
            ✅ Message sent! We'll get back to you within 24 hours.
          </div>
          <form v-else @submit.prevent="sendMessage" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
              <input v-model="form.name" required placeholder="Your name"
                class="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-500" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Email *</label>
              <input v-model="form.email" type="email" required placeholder="your@email.com"
                class="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-500" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
              <input v-model="form.subject" placeholder="How can we help?"
                class="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-500" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Message *</label>
              <textarea v-model="form.message" required rows="5" placeholder="Your message..."
                class="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-500 resize-none"></textarea>
            </div>
            <div v-if="error" class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
              ⚠️ {{ error }}
            </div>
            <button type="submit" :disabled="sending"
              class="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition">
              {{ sending ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>

        <!-- Contact Info -->
        <div class="space-y-4">
          <div v-for="info in contactInfo" :key="info.title"
            class="bg-white rounded-xl shadow-sm p-5">
            <div class="text-2xl mb-2">{{ info.icon }}</div>
            <h3 class="font-bold text-gray-900 mb-1">{{ info.title }}</h3>
            <p class="text-gray-500 text-sm leading-relaxed">{{ info.value }}</p>
          </div>
          <a href="https://wa.me/250722182489" target="_blank"
            class="block bg-green-500 hover:bg-green-600 text-white text-center font-bold py-3 rounded-xl transition">
            💬 Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const sent = ref(false)
const sending = ref(false)
const error = ref('')
const form = ref({ name: '', email: '', subject: '', message: '' })

const contactInfo = [
  { icon: '📍', title: 'Location', value: 'Kigali, Rwanda' },
  { icon: '📱', title: 'WhatsApp', value: '+250 722182489' },
  { icon: '📧', title: 'Email', value: 'info@emarketkigali.com' },
  { icon: '⏰', title: 'Business Hours', value: 'Monday – Saturday\n8:00 AM – 6:00 PM' },
]

const sendMessage = async () => {
  error.value = ''
  sending.value = true
  try {
    // Simulate sending — replace with api.post('/messages', form.value) if you add a messages route
    await new Promise(r => setTimeout(r, 1000))
    sent.value = true
  } catch (e) {
    error.value = 'Failed to send message. Please try again.'
  } finally {
    sending.value = false
  }
}
</script>