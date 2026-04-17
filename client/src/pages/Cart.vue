<template>
  <div class="cart-page">
    <div class="cart-wrapper">
      <h1 class="cart-title">🛒 Shopping Cart</h1>

      <!-- ── Filled Cart ───────────────────────────────────────────────────── -->
      <div v-if="cartStore.items.length > 0" class="cart-layout">

        <!-- Left: Cart Items -->
        <div class="cart-items-col">
          <div class="cart-items-box">

            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="cart-item"
            >
              <!-- Image -->
              <img
                :src="item.image || 'https://via.placeholder.com/100x100?text=No+Image'"
                :alt="item.name"
                class="item-image"
                @error="e => e.target.src = 'https://via.placeholder.com/100x100?text=No+Image'"
              />

              <!-- Details -->
              <div class="item-details">
                <p class="item-category">{{ item.category }}</p>
                <h3 class="item-name">{{ item.name }}</h3>

                <!-- Unit price -->
                <div class="item-unit-price">
                  <span v-if="item.salePrice" class="old-price">₦{{ item.price.toLocaleString() }}</span>
                  <span class="price">₦{{ (item.salePrice || item.price).toLocaleString() }}</span>
                </div>

                <!-- Quantity controls -->
                <div class="qty-controls">
                  <button @click="decrease(item.id)" class="qty-btn">−</button>
                  <span class="qty-value">{{ item.quantity }}</span>
                  <button @click="increase(item.id)" class="qty-btn">+</button>
                </div>
              </div>

              <!-- Right: subtotal + remove -->
              <div class="item-right">
                <p class="item-subtotal">₦{{ ((item.salePrice || item.price) * item.quantity).toLocaleString() }}</p>
                <button @click="cartStore.removeItem(item.id)" class="remove-btn">✕ Remove</button>
              </div>
            </div>

          </div>

          <!-- Continue shopping -->
          <router-link to="/shop" class="continue-link">← Continue Shopping</router-link>
        </div>

        <!-- Right: Order Summary -->
        <div class="summary-col">
          <div class="summary-box">
            <h2 class="summary-title">Order Summary</h2>

            <div class="summary-rows">
              <div class="summary-row">
                <span>Subtotal ({{ cartStore.itemCount }} item{{ cartStore.itemCount !== 1 ? 's' : '' }})</span>
                <span class="fw">₦{{ cartStore.total.toLocaleString() }}</span>
              </div>
              <div class="summary-row">
                <span>Delivery Fee</span>
                <span class="fw">₦2,500</span>
              </div>
              <div v-if="discountAmount > 0" class="summary-row discount-row">
                <span>Discount ({{ promoApplied }})</span>
                <span class="fw">−₦{{ discountAmount.toLocaleString() }}</span>
              </div>
            </div>

            <div class="summary-total">
              <span>Total</span>
              <span>₦{{ grandTotal.toLocaleString() }}</span>
            </div>

            <!-- Promo Code -->
            <div class="promo-section">
              <p class="promo-label">Promo Code</p>
              <div class="promo-row">
                <input
                  v-model="promoCode"
                  placeholder="Enter code..."
                  class="promo-input"
                  @keyup.enter="applyPromo"
                />
                <button @click="applyPromo" class="promo-btn">Apply</button>
              </div>
              <p v-if="promoMessage" :class="['promo-msg', promoSuccess ? 'success' : 'error']">
                {{ promoMessage }}
              </p>
            </div>

            <!-- Checkout Button -->
            <router-link to="/checkout" class="checkout-btn">
              Proceed to Checkout →
            </router-link>
          </div>
        </div>
      </div>

      <!-- ── Empty Cart ────────────────────────────────────────────────────── -->
      <div v-else class="empty-cart">
        <div class="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <router-link to="/shop" class="shop-now-btn">Shop Now</router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '../store/cart'

const cartStore = useCartStore()

// ── Promo ─────────────────────────────────────────────────────────────────────
const promoCode    = ref('')
const promoApplied = ref('')
const promoMessage = ref('')
const promoSuccess = ref(false)
const discountAmount = ref(0)

const PROMO_CODES = {
  WELCOME10: 0.10,  // 10 % off
  SAVE20:    0.20,  // 20 % off
  FLAT5000:  null,  // flat ₦5,000 off (handled separately)
}

const applyPromo = () => {
  const code = promoCode.value.trim().toUpperCase()
  if (!code) return

  if (code === 'FLAT5000') {
    discountAmount.value = Math.min(5000, cartStore.total)
    promoApplied.value   = code
    promoMessage.value   = '₦5,000 flat discount applied! 🎉'
    promoSuccess.value   = true
  } else if (PROMO_CODES[code] !== undefined) {
    discountAmount.value = Math.floor(cartStore.total * PROMO_CODES[code])
    promoApplied.value   = code
    promoMessage.value   = `${PROMO_CODES[code] * 100}% discount applied! 🎉`
    promoSuccess.value   = true
  } else {
    promoMessage.value = 'Invalid promo code. Try WELCOME10 or SAVE20.'
    promoSuccess.value = false
  }
  promoCode.value = ''
}

// ── Computed ──────────────────────────────────────────────────────────────────
const grandTotal = computed(() =>
  Math.max(0, cartStore.total + 2500 - discountAmount.value)
)

// ── Quantity helpers ──────────────────────────────────────────────────────────
const increase = (id) => {
  const item = cartStore.items.find(i => i.id === id)
  if (item) cartStore.updateQuantity(id, item.quantity + 1)
}

const decrease = (id) => {
  const item = cartStore.items.find(i => i.id === id)
  if (item) cartStore.updateQuantity(id, item.quantity - 1)
}
</script>

<style scoped>
/* ── Page Shell ──────────────────────────────────────────────────────────── */
.cart-page {
  min-height: 100vh;
  background: #f4f6f9;
  padding: 32px 16px;
}

.cart-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

.cart-title {
  font-size: 30px;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 28px;
}

/* ── Layout ──────────────────────────────────────────────────────────────── */
.cart-layout {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
  align-items: start;
}

/* ── Cart Items Box ──────────────────────────────────────────────────────── */
.cart-items-box {
  background: white;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(0,0,0,.07);
  overflow: hidden;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.2s;
}
.cart-item:last-child { border-bottom: none; }
.cart-item:hover { background: #fafafa; }

.item-image {
  width: 90px;
  height: 90px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  border: 1px solid #eee;
}

.item-details { flex: 1; }

.item-category {
  font-size: 11px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 4px;
}

.item-name {
  font-size: 15px;
  font-weight: 700;
  color: #222;
  margin: 0 0 8px;
}

.item-unit-price {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.old-price {
  font-size: 12px;
  color: #bbb;
  text-decoration: line-through;
}

.price {
  font-size: 15px;
  font-weight: 700;
  color: #007bff;
}

/* Quantity controls */
.qty-controls {
  display: inline-flex;
  align-items: center;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
}

.qty-btn {
  background: #f5f5f5;
  border: none;
  padding: 6px 14px;
  font-size: 18px;
  cursor: pointer;
  line-height: 1;
  transition: background 0.2s;
  color: #333;
}
.qty-btn:hover { background: #e8e8e8; }

.qty-value {
  padding: 6px 16px;
  font-weight: 700;
  font-size: 15px;
  min-width: 36px;
  text-align: center;
  border-left: 1px solid #e0e0e0;
  border-right: 1px solid #e0e0e0;
}

/* Right column inside item */
.item-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}

.item-subtotal {
  font-size: 17px;
  font-weight: 800;
  color: #1a1a2e;
  margin: 0;
}

.remove-btn {
  background: none;
  border: none;
  color: #dc3545;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 0;
  transition: opacity 0.2s;
}
.remove-btn:hover { opacity: 0.7; }

/* Continue link */
.continue-link {
  display: inline-block;
  margin-top: 16px;
  color: #007bff;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
}
.continue-link:hover { text-decoration: underline; }

/* ── Order Summary ───────────────────────────────────────────────────────── */
.summary-box {
  background: white;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(0,0,0,.07);
  padding: 24px;
  position: sticky;
  top: 80px;
}

.summary-title {
  font-size: 20px;
  font-weight: 800;
  color: #1a1a2e;
  margin: 0 0 20px;
}

.summary-rows {
  border-top: 1px solid #f0f0f0;
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #555;
}

.discount-row { color: #28a745; }

.fw { font-weight: 700; }

.summary-total {
  display: flex;
  justify-content: space-between;
  font-size: 20px;
  font-weight: 800;
  color: #1a1a2e;
  border-top: 2px solid #f0f0f0;
  padding-top: 16px;
  margin-bottom: 24px;
}

/* Promo */
.promo-section { margin-bottom: 20px; }

.promo-label {
  font-size: 13px;
  font-weight: 700;
  color: #333;
  margin-bottom: 8px;
}

.promo-row {
  display: flex;
  gap: 8px;
}

.promo-input {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}
.promo-input:focus { border-color: #007bff; }

.promo-btn {
  background: #333;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}
.promo-btn:hover { background: #555; }

.promo-msg {
  font-size: 13px;
  margin-top: 8px;
  font-weight: 600;
}
.promo-msg.success { color: #28a745; }
.promo-msg.error   { color: #dc3545; }

/* Checkout button */
.checkout-btn {
  display: block;
  width: 100%;
  background: #007bff;
  color: white;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  padding: 14px;
  border-radius: 10px;
  text-decoration: none;
  transition: background 0.3s, transform 0.15s;
}
.checkout-btn:hover {
  background: #0056b3;
  transform: translateY(-1px);
}
.checkout-btn:active { transform: translateY(0); }

/* ── Empty Cart ──────────────────────────────────────────────────────────── */
.empty-cart {
  text-align: center;
  padding: 80px 20px;
  background: white;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(0,0,0,.07);
}

.empty-icon { font-size: 64px; margin-bottom: 16px; }

.empty-cart h2 {
  font-size: 24px;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 8px;
}

.empty-cart p {
  color: #888;
  font-size: 15px;
  margin-bottom: 28px;
}

.shop-now-btn {
  display: inline-block;
  background: #007bff;
  color: white;
  padding: 14px 36px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.3s;
}
.shop-now-btn:hover { background: #0056b3; }

/* ── Responsive ──────────────────────────────────────────────────────────── */
@media (max-width: 900px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }

  .summary-box { position: static; }
}

@media (max-width: 560px) {
  .cart-item {
    flex-wrap: wrap;
    padding: 16px;
  }

  .item-right {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }
}
</style>
