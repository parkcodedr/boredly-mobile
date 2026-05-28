export type Task = {
  id: string;
  socialType: "YOUTUBE" | "FACEBOOK" | "TWITTER" | "INSTAGRAM";
  rewardPerTask: string;
  status?: "PENDING" | "COMPLETED"|"ACTIVE";
  targetLink: string;
  taskType: string;
  handle: string;
};
