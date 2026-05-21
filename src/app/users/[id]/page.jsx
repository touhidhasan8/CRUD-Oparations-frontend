import { userDetailsData } from "@/app/lib/data";
import React from "react";

const DetailsPage = async({ params }) => {
  const { id } = await params;
  const userDetails = await userDetailsData(id);
  console.log(userDetails);
  return (
    <div>
      <h1>User Details</h1>
      <h2>{userDetails.userName}</h2>
    </div>
  );
};

export default DetailsPage;
