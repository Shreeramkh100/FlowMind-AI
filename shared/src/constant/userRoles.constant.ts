import * as z from "zod";

export const UserRolesEnum = {
  ADMIN: "admin",
  PROJECT_ADMIN: "project_admin",
  MEMBER: "member",
} as const;

// Derive UserRole type from UserRolesEnum
export type UserRole = (typeof UserRolesEnum)[keyof typeof UserRolesEnum];

export const AvailableUserRoles: UserRole[] = Object.values(UserRolesEnum);

export const userRoleSchema = z.enum(UserRolesEnum);
