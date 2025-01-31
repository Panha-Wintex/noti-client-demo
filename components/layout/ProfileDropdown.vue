<template>
  <el-dropdown class="p-3">
   <div class="flex gap-6 items-center !outline-none !border-none">
      <SharedTypography tag="p" label="Lucky Flyman" variant="body-medium" class="text-white"/>
      <IconsArrowDown/>
   </div>
    <template #dropdown>
      <el-dropdown-menu class="w-[214px] !px-2">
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
            <IconsProfile/>
            Profile
          </el-dropdown-item>
          <el-dropdown-item >
            <IconsShoppingCart class="text-black"/>
            Subscription
          </el-dropdown-item>
          <el-dropdown-item divided>
            <IconsLogout/>
            Logout
          </el-dropdown-item>
        </div>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script lang="ts" setup>
import { ArrowDown } from '@element-plus/icons-vue'
</script>
<style scoped>
.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
</style>