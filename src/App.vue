<script setup>
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import FeatureSection from './components/FeatureSection.vue'
import AdapterSection from './components/AdapterSection.vue'
import QuickStartSection from './components/QuickStartSection.vue'
import CommunitySection from './components/CommunitySection.vue'
import SiteFooter from './components/SiteFooter.vue'

</script>

<template>
  <SiteNav />
  <main>
    <HeroSection />
    <FeatureSection />
    <AdapterSection />
    <QuickStartSection />
    <CommunitySection />
  </main>
  <SiteFooter />
</template>
