<template>
  <div class="product-card">
    <div class="image-box">
      <img :src="product.image" />
      <span v-if="product.salePrice" class="badge">SALE</span>
    </div>

    <div class="info">
      <h2>{{ product.name }}</h2>
      <p class="category">{{ product.category }}</p>

      <div class="price">
        <span v-if="product.salePrice" class="old">
          ₦{{ product.price }}
        </span>
        <span class="new">
          ₦{{ product.salePrice || product.price }}
        </span>
      </div>

      <p class="rating">⭐ {{ product.rating }}</p>

      <button @click="addToCart">Add to Cart</button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  product: Object
})

const emit = defineEmits(['add-to-cart'])

const addToCart = () => {
  emit('add-to-cart', props.product)
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #ddd;
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.image-box {
  height: 180px;
  position: relative;
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: red;
  color: white;
  padding: 4px 8px;
}

.info {
  padding: 10px;
}

.category {
  font-size: 12px;
  color: gray;
}

.price {
  display: flex;
  gap: 6px;
}

.old {
  text-decoration: line-through;
  color: #999;
}

.new {
  font-weight: bold;
  color: #007bff;
}

.rating {
  font-size: 13px;
}

button {
  margin-top: 8px;
  width: 100%;
  padding: 8px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>