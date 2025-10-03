<template>
  <div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

const profile = useProfileStore()

onMounted(() => {
  const config = useRuntimeConfig();
  console.log(profile.userInfo.uid)

  window.JAOSUA_CONFIG = {
    userUid: config.public.userUid,
    logoUrl: config.public.logoUrl,
    playerId: profile.userInfo.uid,
  }
  // To la 1000
  //venghak 1002
  // Ten one 1004

  const script = document.createElement('script')
  script.src = config.public.url
  script.defer = true
  document.head.appendChild(script)
})
</script>