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
    name: "menu.home",
    icon: Home,
    path: "/home/dashboard",
  },
  {
    name: "menu.subscriptions",
    icon: Cart,
    path: "/subscriptions",
  },
  {
    name: "menu.order",
    icon: Table,
    path: "/order",
  },
  {
    name: "menu.sending",
    icon: Briefcase,
    sub: [
      {
        name: "menu.sender_id",
        path: "/sending/sender-id",
      },
      {
        name: "menu.sms_template",
        path: "/sending/sms-template",
      },
      // {
      //   name: "Tracking Domain",
      //   path: "/sending/tracking-domain",
      // },
    ],
  },
  {
    name: "menu.contact",
    icon: User,
    sub: [
      {
        name: "menu.group_contact",
        path: "/contact/group",
      },
      {
        name: "menu.blacklist",
        path: "/contact/blacklist",
      },
    ],
  },
  {
    name: "menu.sms",
    icon: PaperAirplane,
    sub: [
      {
        name: "menu.quick_send",
        path: "/sms/quick-send",
      },
      {
        name: "menu.make_campaign",
        path: "/sms/make-campaign",
      },
      {
        name: "menu.send_with_file",
        path: "/sms/send-with-file",
      },
      {
        name: "menu.otp",
        path: "/sms/otp",
      },
    ],
  },
  {
    name: "menu.reports",
    icon: Chart,
    sub: [
      // {
      //   name: "All Messages",
      //   path: "/reports/all-messages",
      // },
      {
        name: "menu.campaigns",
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
        name: "menu.quick_send",
        path: "/reports/quick",
      },
      {
        name: "menu.otp",
        path: "/reports/otp",
      },
    ],
  },
  {
    name: "menu.branch",
    icon: Store,
    path: "/branch",
  },
  // {
  //   name: 'Course',
  //   icon: Bookmark,
  //   path: '/course'
  // },
  {
    name: "menu.sms_api",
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
    name: "menu.cart",
    path: "/cart",
  },
  {
    name: "menu.profile",
    path: "/profile",
  },
  {
    name: "menu.contact",
    path: "/contact/group/:slug",
  },
  {
    name: "menu.order_information",
    path: "/order/:slug",
  },
  {
    name: "menu.campaigns",
    path: "/reports/campaigns/:slug",
  },
  {
    name: "sms_details",
    path: "/reports/campaigns/:slug/sms-detail",
  },
  {
    name: "menu.make_otp_project",
    path: "/sms/otp/create",
  },
  {
    name: "menu.home",
    path: "/home/package-detail",
  },
  {
    name: "menu.home",
    path: "/home/payment-history",
  },
  {
    name: "menu.credit",
    path: "/branch/credit"
  }
];
