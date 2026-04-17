<template>
  <div class="simple-page">
    <div class="container">
      <div class="redirect-card">
        <div class="icon">🔒</div>
        <h2>Admin Access Required</h2>
        <p>Order tracking is managed through the admin dashboard.</p>
        <router-link to="/" class="btn-home">← Back to Store</router-link>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.simple-page { min-height: 100vh; background: #f8fafc; display: flex; align-items: center; justify-content: center; padding: 2rem; }
.container { width: 100%; }
.redirect-card { background: #fff; border-radius: 16px; padding: 3rem; text-align: center; max-width: 420px; margin: 0 auto; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
.icon { font-size: 3rem; margin-bottom: 1rem; }
h2 { font-size: 1.4rem; font-weight: 800; color: #0f172a; margin-bottom: 0.75rem; }
p { color: #64748b; margin-bottom: 1.5rem; }
.btn-home { display: inline-block; background: #2563eb; color: #fff; text-decoration: none; padding: 0.75rem 1.75rem; border-radius: 8px; font-weight: 700; }
</style>