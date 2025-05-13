<template>
  <div class="grid md:grid-cols-2 min-h-screen overflow-hidden">
    <div class="relative hidden md:flex justify-center items-center bg-primary w-full">
      <div
        class="absolute -top-[255px] z-0 right-4 w-[300px] h-[300px] rounded-full bg-transparent ring-[95px] ring-white/10" />
      <div class="absolute -top-[180px] z-10 right-[200px] bg-primary/90 w-[300px] h-[300px] rounded-full blur-2xl" />
      <div
        class="absolute -bottom-[270px] z-0 -left-[40px] w-[300px] h-[300px] rounded-full bg-transparent ring-[95px] ring-white/10" />
      <div
        class="absolute -bottom-[180px] z-10 right-[200px] bg-primary/90 w-[300px] h-[300px] rounded-full blur-2xl" />
      <div class="flex flex-col gap-24 h-[700px] z-20 px-6 py-4">
        <div class="flex gap-2 items-center">
          <IconsSMS2Fly class=""/>
          <shared-typography tag="h1" variant="headline-6" weight="semibold" class="text-white" :label="'SMS2FLY'" />
        </div>
        <div>
          <img src="/public/images/dashboard.png" alt="dashboard" class="w-[555px] object-contain" />
        </div>
        <div>
          <shared-typography tag="h1" variant="headline-6" weight="semibold" class="text-white"
            :label="'Welcome Back !'" />
          <shared-typography tag="p" variant="body-medium" class="text-white"
            :label="'Watch your data grow from anywhere with remote analytics.'" />
        </div>
      </div>
    </div>
    <div class="bg-white flex justify-center items-center w-full text-black">
      <div class=" w-full px-10 md:w-[406px] md:px-0 space-y-7">
        <div class=" flex gap-2 items-center md:hidden">
          <IconsSMS2Fly />
          <shared-typography tag="h1" variant="headline-6" weight="semibold" :label="'SMS2FLY'" />
        </div>
        <slot/>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { errorNotification } from '~/helpers/notification';
import { getConfigService } from '~/services/default/get.config.service';

const { data, message } = await getConfigService()

if(message){
  errorNotification({title: 'Error', message})
}

const configStore = useConfigStore()

if (data) {
  Object.assign(configStore.config, data)
}

onMounted(() => {
  const localhost = window.location.hostname == "localhost";
  const domain = `${localhost ? "http://" : "https://"}${
    window.location.hostname
  }${localhost ? ":3000" : ""}`;

  const origin = useCookie("origin");

  origin.value = domain;
});

</script>

<style scoped></style>