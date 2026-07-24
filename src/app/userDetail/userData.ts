import { UserType } from "@/types/user";

export const userData = (user: UserType) => {
  const userInfoItems = [
    {
      label: "First Name",
      iconName: "shield" as const,
      value: user.firstName,
      isLink: false,
    },
    {
      label: "Last Name",
      iconName: "user" as const,
      value: user.lastName,
      isLink: false,
    },
    {
      label: "Email",
      iconName: "mail" as const,
      value: user.email,
      isLink: false,
    },
    {
      label: "Support URL",
      iconName: "link" as const,
      value: user.supportUrl || "https://reqres.in/#support-heading",
      isLink: true,
    },
  ];
  return userInfoItems;
};
