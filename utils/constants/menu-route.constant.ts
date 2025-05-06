import Home from "~/components/icons/Home.vue";
import Cart from "~/components/icons/Cart.vue";
import Table from "~/components/icons/Table.vue";
import User from "~/components/icons/User.vue";
import Chart from "~/components/icons/Chart.vue";
import PaperAirplane from "~/components/icons/PaperAirplane.vue";
import Store from "~/components/icons/Store.vue";
import Plugin from "~/components/icons/Plugin.vue";
import Briefcase from "~/components/icons/Briefcase.vue";
import type { Route } from "~/types/common/route.common";

export const MENU_ROUTES: Route[] = [
  {
    name: "Home",
    icon: Home,
    path: "/home",
  },
  {
    name: "Subscriptions",
    icon: Cart,
    path: "/subscriptions",
  },
  {
    name: "Order List",
    icon: Table,
    path: "/order",
  },
  {
    name: "Sending",
    icon: Briefcase,
    sub: [
      {
        name: "Sender ID",
        path: "/sending/sender-id",
      },
      {
        name: "SMS Template",
        path: "/sending/sms-template",
      },
      {
        name: "Tracking Domain",
        path: "/sending/tracking-domain",
      },
    ],
  },
  {
    name: "Contact",
    icon: User,
    sub: [
      {
        name: "Group Contact",
        path: "/contact/group",
      },
      {
        name: "Blacklist",
        path: "/contact/blacklist",
      },
    ],
  },
  {
    name: "SMS",
    icon: PaperAirplane,
    sub: [
      {
        name: "Quick Send",
        path: "/sms/quick-send",
      },
      {
        name: "Make Campaign",
        path: "/sms/make-campaign",
      },
      {
        name: "Send with File",
        path: "/sms/send-with-file",
      },
      {
        name: "Make Project OTP",
        path: "/sms/otp",
      },
    ],
  },
  {
    name: "Reports",
    icon: Chart,
    sub: [
      // {
      //   name: "All Messages",
      //   path: "/reports/all-messages",
      // },
      {
        name: "Campaigns",
        path: "/reports/campaigns",
      },
      // {
      //   name: "Schedule Campaign",
      //   path: "/reports/schedule-campaign",
      // },
      // {
      //   name: "Check Message",
      //   path: "/reports/check-message",
      // },
      // {
      //   name: "Short Link",
      //   path: "/reports/short-link",
      // },
      {
        name: "Quick",
        path: "/reports/quick",
      },
      {
        name: "OTP",
        path: "/reports/otp",
      },
    ],
  },
  {
<<<<<<< HEAD
=======
    name: "Sending",
    icon: Briefcase,
    sub: [
      {
        name: "Sender ID",
        path: "/sending/sender-id",
      },
      {
        name: "SMS Template",
        path: "/sending/sms-template",
      },
      // {
      //   name: "Tracking Domain",
      //   path: "/sending/tracking-domain",
      // },
    ],
  },
  {
>>>>>>> f5894903da232ed34b0693901ae4f68b4680a1f4
    name: "Branch",
    icon: Store,
    path: "/branch",
  },
  // {
  //   name: 'Course',
  //   icon: Bookmark,
  //   path: '/course'
  // },
  {
    name: "SMS API",
    icon: Plugin,
    path: "/sms-api",
  },
  // {
  //   name: 'Affiliate',
  //   icon: Money,
  //   path: '/affiliate'
  // },
];

export const OTHER_ACCESSIBLE_ROUTES: Route[] = [
  {
    name: "Cart",
    path: "/cart",
  },
  {
    name: "Profile",
    path: "/profile",
  },
  {
    name: "Contact",
    path: "/contact/group/:slug",
  },
  {
    name: 'Order Information',
    path: "/order/:slug"
  }
];
