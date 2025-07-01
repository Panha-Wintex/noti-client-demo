<template>
  <div
    class="bg-primary h-[80px] flex justify-between items-center mt-5 rounded-xl text-white px-6"
  >
    <div class="flex items-center gap-2">
      <div class="cursor-pointer" @click="handleSidebarToggle">
        <Transition :duration="2000">
          <div>
            <IconsBurgerCenterLeft key="1" v-if="isOpen" />
            <IconsBurger key="2" v-else />
          </div>
        </Transition>
      </div>
      <SharedTypography
        tag="h1"
        :label="t(title)"
        variant="headline-1"
        weight="semibold"
      />
    </div>

    <div class="flex gap-4 md:gap-6 items-center">
      <el-dropdown trigger="click">
        <div v-if="locale == 'en'">
          <img
            src="https://flagcdn.com/gb.svg"
            alt="English"
            class="w-[28px] h-[28px] object-cover rounded-full"
          />
        </div>

        <div v-else-if="locale == 'km'">
          <img
            src="https://flagcdn.com/kh.svg"
            alt="ភាសាខ្មែរ"
            class="w-[28px] h-[28px] object-cover rounded-full"
          />
        </div>

        <div v-else-if="locale == 'th'">
          <img
            src="https://flagcdn.com/th.svg"
            alt="ភាសាខ្មែរ"
            class="w-[28px] h-[28px] object-cover rounded-full"
          />
        </div>
        <template #dropdown>
          <el-dropdown-menu class="space-y-2">
            <el-dropdown-item
              v-for="available in locales"
              :key="available.code"
              class="min-w-[144px]"
              @click="() => setLocale(available.code)"
            >
              <shared-typography
                tag="span"
                variant="body-small"
                weight="medium"
                class="text-secondary-900 dark:text-secondary-450"
                :label="available.name ?? ''"
              />
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <div class="cursor-pointer hidden xs:block" @click="handleCartClick">
        <IconsShoppingCart class="text-white" />
      </div>
      <div
        class="hidden lg:flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-2 rounded-lg"
      >
        <div class="flex items-center gap-1.5">
          <IconsStackCoin class="text-white/90 w-4 h-4" />
          <SharedTypography
            tag="span"
            variant="body-small"
            :label="
              formatNumberWithCommas(profileMe?.user.credit.toString() || '0')
            "
            class="text-white font-medium"
          />
        </div>
        <div class="w-px h-4 bg-white/20"></div>
        <SharedTypography
          tag="span"
          variant="body-extra-small"
          :label="$t('home.balance_credit')"
          class="text-white/80"
        />
      </div>
      <div>
        <LayoutProfileDropdown />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const pageStore = usePageStore();
const { title } = storeToRefs(pageStore);
const sidebarStore = useSidebarStore();
const { isOpen } = storeToRefs(sidebarStore);
const webConfigStore = useWebConfigStore();
const { profileMe } = storeToRefs(webConfigStore);

const localePath = useLocalePath();
const router = useRouter();
const { locale, locales, setLocale } = useI18n();

// const switchLocalePath = useSwitchLocalePath();

const handleCartClick = () => {
  router.push(localePath("/subscriptions"));
};

const handleSidebarToggle = () => {
  isOpen.value = !isOpen.value;
};

import { useI18n } from "vue-i18n";
import { formatNumberWithCommas } from "~/helpers/number";

const { t } = useI18n();
</script>
