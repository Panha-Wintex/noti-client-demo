<template>
  <el-dropdown>
   <div class="flex gap-6 items-center !outline-none !border-none">
      <div class="w-[48px] h-[48px] rounded-full overflow-hidden">
        <img :src="cacheBustedUrl(user.image?.signed_utl as string) || '/images/user.png'" alt="user">
      </div>
      <SharedTypography tag="p" variant="body-medium" class="hidden md:block text-white" :label="user.fullname"/>
      <IconsArrowDown class="hidden md:block"/>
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
                <SharedTypography tag="p" variant="body-small" :label="'Balance Credit'"/>
                <SharedTypography tag="p" variant="body-small" :label="user?.credit?.toString()"/>
              </div>
            </div>
          </el-dropdown-item>
          <el-dropdown-item divided>
            <div @click="handleProfileClick" class="flex gap-2 items-center">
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
import useUserComposable from '~/composables/user/use.user.composable';
import { cacheBustedUrl } from '~/helpers/image';

const router = useRouter()
const useAuthLogout = useAuthLogoutComposable()
const { get, user } = useUserComposable()

await get()

const handleProfileClick = () => {
  router.push('/profile')
}

</script>

<style scoped>
.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
</style>