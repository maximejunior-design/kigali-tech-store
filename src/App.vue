<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <Header />
    <main>
      <RouterView />
    </main>
    <Footer />
    <ToastContainer />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import ToastContainer from './components/ToastContainer.vue'
</script>
