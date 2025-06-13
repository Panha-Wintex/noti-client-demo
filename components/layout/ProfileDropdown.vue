<template>
  <el-dropdown>
   <div class="flex gap-6 items-center !outline-none !border-none">
      <div class="w-[48px] h-[48px] rounded-full overflow-hidden">
        <img :src="cacheBustedUrl(profileMe?.user.avatar as string) || '/images/user.png'" alt="user">
      </div>
      <SharedTypography tag="p" variant="body-medium" class="hidden md:block text-white" :label="userInfo?.fullname || ''"/>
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
                <SharedTypography tag="p" variant="body-small" :label="$t('home.balance_credit')"/>
                <SharedTypography tag="p" variant="body-small" :label="userInfo?.credit?.toString() || ''"/>
              </div>
            </div>
          </el-dropdown-item>
          <el-dropdown-item divided @click="handleProfileClick">
            <div class="flex gap-2 items-center">
              <IconsProfile/>
              <p>{{ $t('menu.profile') }}</p>
            </div>
          </el-dropdown-item>
          <el-dropdown-item @click="handleSubscriptionsClick">
            <div class="flex gap-2 items-center">
              <IconsShoppingCart class="text-black w-[14px] h-[14px] "/>
              <p>{{ $t('menu.subscriptions') }}</p>
            </div>
          </el-dropdown-item>
          <el-dropdown-item divided @click="useAuthLogout.logout">
            <div class="flex gap-2 items-center">
              <IconsLogout/>
              <p>{{ $t('logout') }}</p>
            </div>
          </el-dropdown-item>
        </div>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script lang="ts" setup>
import useAuthLogoutComposable from '~/composables/auth/use.auth.logout.composable';
import { cacheBustedUrl } from '~/helpers/image';
const localePath = useLocalePath();
const router = useRouter()
const useAuthLogout = useAuthLogoutComposable()
const profileStore = useProfileStore()
const { userInfo } = storeToRefs(profileStore)
const webConfigStore = useWebConfigStore()
const { profileMe } = storeToRefs(webConfigStore)

const handleProfileClick = () => {
  router.push(localePath('/profile'))
}

const handleSubscriptionsClick = () => {
  router.push(localePath('/subscriptions'))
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