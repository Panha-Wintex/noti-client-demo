<template>
  <el-container class="!h-screen">
    <el-aside width="272px">
      <SharedSms2fly class="bg-white text-black pl-[31px] py-4 sticky top-0 z-50"/>
      <el-scrollbar class="bg-white">
        <el-menu>
          <template v-for="(item, index) in menu" :key="index">
              <el-menu-item 
                v-if="!item.sub" 
                :index="index.toString()"
                @click="handleMenuClick(item.route!)"
              >
              <el-icon v-if="item.icon"><component :is="item.icon" /></el-icon>
              {{ item.name }}
            </el-menu-item>
            <el-sub-menu v-else :index="index.toString()" class="!transition-all">
              <template #title>
                <el-icon v-if="item.icon"><component :is="item.icon" /></el-icon>
                {{ item.name }}
              </template>
              <el-menu-item 
                v-for="(subItem, subIndex) in item.sub" 
                :key="subIndex" 
                :index="`${index}-${subIndex}`"
                @click="handleMenuClick(subItem.route)"
                >
                {{ subItem.name }}
              </el-menu-item>
            </el-sub-menu>

          </template>
        </el-menu>
      </el-scrollbar>
    </el-aside>

    <el-container>
      <el-header style="text-align: right; font-size: 12px">
        <div class="toolbar">
          <el-dropdown>
            <el-icon style="margin-right: 8px; margin-top: 1px">
              <setting />
            </el-icon>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>View</el-dropdown-item>
                <el-dropdown-item>Add</el-dropdown-item>
                <el-dropdown-item>Delete</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <span>Tom</span>
        </div>
      </el-header>

      <el-main>
        <el-scrollbar>
          <slot />
        </el-scrollbar>
      </el-main>
    </el-container>
  </el-container>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Menu as IconMenu, Message, Setting } from '@element-plus/icons-vue'
import Home from '~/components/icons/Home.vue';
import Cart from '~/components/icons/Cart.vue';
import Table from '~/components/icons/Table.vue';
import User from '~/components/icons/User.vue';
import Chart from '~/components/icons/Chart.vue';
import PaperAirplane from '~/components/icons/PaperAirplane.vue';
import Store from '~/components/icons/Store.vue';
import Plugin from '~/components/icons/Plugin.vue';
import Briefcase from '~/components/icons/Briefcase.vue';
import Money from '~/components/icons/Money.vue';

interface Menu {
  name: string;
  icon: Component | null;
  route?: string;
  sub?: {
    name: string;
    route: string;
  }[]
}

const router = useRouter()

const menu: Menu[] = [
  {
    name: 'Home',
    icon: Home,
    route: '/dashboard'
  },
  {
    name: 'Subscriptions',
    icon: Cart,
    route: '/subscription'
  },
  {
    name: 'SMS',
    icon: Table,
    sub: [
      {
        name: 'Quick Send',
        route: '/sms/quick-send'
      },
      {
        name: 'Make Campaign',
        route: '/sms/make-campaign'
      },
      {
        name: 'Send with File',
        route: '/sms/send-with-file'
      },
      {
        name: 'OTP',
        route: '/sms/otp'
      }
    ]
  },
  {
    name: 'Contact',
    icon: User,
    sub: [
      {
        name: 'Group Contact',
        route: '/contact/group-contact'
      },
      {
        name: 'Blacklist',
        route: '/contact/blacklist'
      }
    ]
  },
  {
    name: 'Reports',
    icon: Chart,
    sub: [
      {
        name: 'All Messages',
        route: '/reports/all-messages'
      },
      {
        name: 'Campaigns',
        route: '/reports/campaigns'
      },
      {
        name: 'Schedule Campaign',
        route: '/reports/schedule-campaign'
      },
      {
        name: 'Check Message',
        route: '/reports/check-message'
      },
      {
        name: 'Short Link',
        route: '/reports/short-link'
      },
      {
        name: 'Credit',
        route: '/reports/credit'
      },
      {
        name: 'OTP',
        route: '/reports/otp'
      }
    ]
  },
  {
    name: 'Sending',
    icon: PaperAirplane,
    sub: [
      {
        name: 'Sender ID',
        route: '/sending/sender-id'
      },
      {
        name: 'SMS Template',
        route: '/sending/sms-template'
      },
      {
        name: 'Tracking Domain',
        route: '/sending/tracking-domain'
      }
    ]
  },
  {
    name: 'Branch',
    icon: Store,
    route: '/branch'
  },
  {
    name: 'Course',
    icon: Briefcase,
    route: '/course'
  },
  {
    name: 'SMS API',
    icon: Plugin,
    route: '/sms-api'
  },
  {
    name: 'Affiliate',
    icon: Money,
    route: '/affiliate'
  },
]

const handleMenuClick = (route: string) => {
  router.push(route)
}

</script>
