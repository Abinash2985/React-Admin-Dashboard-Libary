// Sidebar imports
import {
  UilEstate,
  UilClipboardAlt,
  UilUsersAlt,
  UilPackage,
  UilChart,
  UilSignOutAlt,
} from "@iconscout/react-unicons";

// Analytics Cards imports
import { UilUsdSquare, UilMoneyWithdrawal } from "@iconscout/react-unicons";
import { keyboard } from "@testing-library/user-event/dist/keyboard";

// Recent Card Imports
import img1 from "../imgs/img1.png";
import img2 from "../imgs/img2.png";
import img3 from "../imgs/img3.png";

// Sidebar Data
export const SidebarData = [
  {
    icon: UilEstate,
    heading: "Dashboard",
  },
  {
    icon: UilClipboardAlt,
    heading: "Books",
  },
  {
    icon: UilUsersAlt,
    heading: "Members",
  },
  {
    icon: UilPackage,
    heading: 'Transactions'
  },
  {
    icon: UilChart,
    heading: 'Reports'
  },
];

// Analytics Cards Data
export const cardsData = [
  {
    title: "Total Books",
    color: {
      backGround: "linear-gradient(180deg, #bb67ff 0%, #c484f3 100%)",
      boxShadow: "0px 10px 20px 0px #e0c6f5",
    },
    barValue: 85,
    value: "1,250",
    png: UilClipboardAlt,
    series: [
      {
        name: "Books",
        data: [200, 220, 250, 300, 320, 400, 450],
      },
    ],
  },
  {
    title: "Active Members",
    color: {
      backGround: "linear-gradient(180deg, #FF919D 0%, #FC929D 100%)",
      boxShadow: "0px 10px 20px 0px #FDC0C7",
    },
    barValue: 60,
    value: "320",
    png: UilUsersAlt,
    series: [
      {
        name: "Members",
        data: [50, 60, 70, 80, 90, 100, 120],
      },
    ],
  },
  {
    title: "Borrowed Books",
    color: {
      backGround:
        "linear-gradient(rgb(248, 212, 154) -146.42%, rgb(255 202 113) -46.42%)",
      boxShadow: "0px 10px 20px 0px #F9D59B",
    },
    barValue: 40,
    value: "75",
    png: UilPackage,
    series: [
      {
        name: "Borrowed",
        data: [10, 15, 20, 25, 30, 35, 40],
      },
    ],
  },
];

// Recent Update Card Data
export const UpdatesData = [
  {
    img: img1,
    name: "Priya Sharma",
    noti: "borrowed 'The Great Gatsby' from the library.",
    time: "2 minutes ago",
  },
  {
    img: img2,
    name: "Rahul Verma",
    noti: "returned 'To Kill a Mockingbird'.",
    time: "15 minutes ago",
  },
  {
    img: img3,
    name: "Amit Singh",
    noti: "registered as a new library member.",
    time: "1 hour ago",
  },
];
