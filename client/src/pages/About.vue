<template>
  <div class="about-page">
    <section class="about-hero">
      <div class="container">
        <h1>About E-Market Kigali</h1>
        <p>Rwanda's premier destination for premium bedding and home textiles</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="about-grid">
          <div class="about-text">
            <h2>Our Story</h2>
            <p>E-Market Kigali was founded with a simple mission: to bring premium quality bedding and home textiles to Rwandan families at fair prices. We believe that a good night's sleep starts with the right bedding, and everyone deserves that luxury.</p>
            <p>Based in Kigali, we source our products from trusted suppliers who share our commitment to quality, sustainability, and fair trade practices. Every sheet, pillowcase, and duvet cover we sell has been carefully selected for its comfort, durability, and value.</p>
          </div>
          <div class="about-image">
            <img src="https://placehold.co/500x400/dbeafe/1e40af?text=Our+Story" alt="About Us" />
          </div>
        </div>

        <div class="values-grid">
          <div class="value-card">
            <div class="value-icon">🌟</div>
            <h3>Quality First</h3>
            <p>Every product is tested and verified for premium quality before it reaches your home.</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🤝</div>
            <h3>Customer Trust</h3>
            <p>We build long-term relationships with our customers through honesty and exceptional service.</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🌍</div>
            <h3>Local Pride</h3>
            <p>Proudly serving Kigali and all of Rwanda, supporting local delivery and customer service.</p>
          </div>
          <div class="value-card">
            <div class="value-icon">♻️</div>
            <h3>Sustainability</h3>
            <p>We prioritize eco-friendly materials and sustainable packaging in all our products.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
</script>

<style scoped>
.about-page { background: #f8fafc; min-height: 100vh; }
.container { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }
.about-hero { background: linear-gradient(135deg, #1e40af, #3b82f6); color: #fff; padding: 4rem 1.5rem; text-align: center; }
.about-hero h1 { font-size: 2.5rem; font-weight: 900; margin-bottom: 0.75rem; }
.about-hero p { font-size: 1.1rem; opacity: 0.9; }
.section { padding: 4rem 0; }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; margin-bottom: 4rem; }
.about-text h2 { font-size: 1.75rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem; }
.about-text p { color: #475569; line-height: 1.7; margin-bottom: 1rem; }
.about-image img { width: 100%; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
.values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.value-card { background: #fff; border-radius: 12px; padding: 1.5rem; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.value-icon { font-size: 2rem; margin-bottom: 0.75rem; }
.value-card h3 { font-weight: 700; color: #0f172a; margin-bottom: 0.5rem; }
.value-card p { font-size: 0.85rem; color: #64748b; line-height: 1.6; }
@media (max-width: 768px) {
  .about-grid { grid-template-columns: 1fr; }
  .values-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>