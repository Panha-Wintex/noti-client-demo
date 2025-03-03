<template>
  <el-dropdown class="p-3">
   <div class="hidden md:flex gap-6 items-center !outline-none !border-none">
      <SharedTypography tag="p" label="Lucky Flyman" variant="body-medium" class="text-white"/>
      <IconsArrowDown/>
   </div>
    <template #dropdown class="">
      <el-dropdown-menu class="w-[214px]">
        <div>
          <el-dropdown-item >
            <div class="flex gap-4">
              <div class="w-[48px] h-[48px] flex justify-center items-center bg-blue-300/40 rounded-md ">
                <IconsStackCoin/>
              </div>
              <div>
                <div>Balance Credit</div>
                <div>99,999</div>
              </div>
            </div>
          </el-dropdown-item>
          <el-dropdown-item divided>
            <div class="flex gap-2 items-center">
              <IconsProfile/>
              <p>Profile</p>
            </div>
          </el-dropdown-item>
          <el-dropdown-item>
            <div class="flex gap-2 items-center">
              <IconsShoppingCart class="text-black w-[14px] h-[14px] "/>
              <p>Subscription</p>
            </div>
          </el-dropdown-item>
          <el-dropdown-item divided>
            <div class="flex gap-2 items-center" @click="useAuthLogout.logout">
              <IconsLogout/>
              <p>Logout</p>
            </div>
          </el-dropdown-item>
        </div>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script lang="ts" setup>
import useAuthLogoutComposable from '~/composables/auth/use.auth.logout.composable';

const useAuthLogout = useAuthLogoutComposable()

</script>
<style scoped>
.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
</style>