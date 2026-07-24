import { UserType } from "@/types/user";

export const filterUsers = (users: UserType[], userQuery: string) => {
  return users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const email = user.email.toLowerCase();
    const query = userQuery.toLowerCase();
    return fullName.includes(query) || email.includes(query);
  });
};
