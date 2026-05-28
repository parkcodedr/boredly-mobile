export interface Campaign {
  id: string;
  ownerId: string;
  socialType: string;
  targetLink: string;
  taskType: string;
  totalTasks: number;
  rewardPerTask: number;
  status: string;
  createdAt: string;
  remainingBudget: number;
  tasks?: { status: string }[];
}

export type CreateCampaignFormData = {
  socialType: string;
  targetLink: string;
  taskType: string;
  totalTasks: number;
  rewardPerTask: number;
};
