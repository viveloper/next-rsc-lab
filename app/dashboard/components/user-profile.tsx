import React, { use } from "react";
import { UserProfileType } from "@/app/dashboard/types";

export const UserProfile = ({
  userPromise,
}: {
  userPromise: Promise<UserProfileType>;
}) => {
  const user = use(userPromise);
  return (
    <div className="p-4 bg-gray-50 rounded-md">
      <p>
        Name: {user.name} (ID: {user.id})
      </p>
      <p>Email: {user.email}</p>
    </div>
  );
};
