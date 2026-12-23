import ApiResponse from "../../utils/apiResponse.utils.js";
import asyncHandler from "../../utils/asyncHandler.utils.js";

const healthCheck = asyncHandler(async (req, res) => {
  res.status(200).json(
    new ApiResponse(200, "Health Check is Good", {
      route: "/api/v1/healthcheck/",
      status: "Server is running successfully",
    }),
  );
});

export default healthCheck;
