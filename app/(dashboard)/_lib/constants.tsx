import {
    LayoutDashboardIcon,
    ChartBarIcon,
    Settings2Icon,
    CircleHelpIcon,
    DatabaseIcon,
    FileChartColumnIcon,
    FileIcon,
    IndianRupee,
    HeartPlus,
    Siren,
    PaintBucket,
    FileBox,
    ChartNoAxesCombined,
    HandCoins,
    type LucideProps
} from "lucide-react";
import { ReactElement } from "react";

export interface NavbarItem {
    title: string;
    url: string;
    icon: ReactElement<LucideProps>;
}

export const user = {
    name: "kirtimaan",
    email: "kirtimaan@example.com",
    avatar: "/avatars/shadcn.jpg",
};

export const primaryNavbar: NavbarItem[] = [
    {
        title: "Overview",
        url: "/",
        icon: <LayoutDashboardIcon />,
    },
    {
        title: "Tips & Donations",
        url: "/tips-donations",
        icon: <IndianRupee/>,
    },
    {
        title: "Transactions",
        url: "/transactions",
        icon: <ChartBarIcon/>,
    },
    {
        title: "Top Supporters",
        url: "/top-supporters",
        icon: <HeartPlus/>,
    },
    {
        title: "Stream Alerts",
        url: "/stream-alters",
        icon: <Siren/>,
    },
    {
        title: "Overlay Designer",
        url: "/overlay-designer",
        icon: <PaintBucket/>,
    },
    {
        title: "My Tipping Page",
        url: "/tipping-page",
        icon: <FileBox/>,
    },
    {
        title: "Analytics",
        url: "/analytics",
        icon: <ChartNoAxesCombined/>,
    },
    {
        title: "Payouts",
        url: "/payouts",
        icon: <HandCoins/>,
    },
];

export const secondaryNavbar: NavbarItem[] = [
    {
        title: "Settings",
        url: "/settings",
        icon: <Settings2Icon/>,
    },
    {
        title: "Get Help",
        url: "/help",
        icon: <CircleHelpIcon/>,
    },
];

export const navbarDocuments: NavbarItem[] = [
    {
        title: "Data Library",
        url: "#",
        icon: <DatabaseIcon/>,
    },
    {
        title: "Reports",
        url: "#",
        icon: <FileChartColumnIcon/>,
    },
    {
        title: "Word Assistant",
        url: "#",
        icon: <FileIcon/>,
    },
];