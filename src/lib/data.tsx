import NoData from "@/assets/images/svg/no-data.svg";

export const noIndicationData = {
    product: {
        title: "No product found",
        description: `Click “add new product” button to get started in adding your first product to your store`,
        image: NoData,
    },
    invoice: {
        title: "No invoice found",
        description: ``,
        image: NoData,
    },
    reporting: {
        title: "No report found",
        description: "",
        image: NoData,
    },
    profile: {
        title: "No profile found",
        description: "",
        image: NoData,
    },
    dashboard: {
        title: "No trend found",
        description: "",
        image: NoData,
    },
    user: {
        title: "No user found",
        description: "",
        image: NoData,
    },
} as const;
