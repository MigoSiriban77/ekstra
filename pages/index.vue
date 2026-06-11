<script setup lang="ts">
useHead({
  title: 'eKstra Dashboard',
})
</script>

<template>
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
    <div class="flex flex-col gap-6 lg:col-span-4">
      <AvailablePointsCard />
      <RecentParticipationsCard />
    </div>

    <div class="lg:col-span-8">
      <RedemptionOptimizerCard />
    </div>

    <div class="lg:col-span-12">
      <ActivitiesThisWeekCard />
    </div>

    <div class="lg:col-span-12">
      <ActivityInsightsCard />
    </div>
  </div>
</template>
