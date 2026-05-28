export type SocialAccount = {
  id: string;
  platform: string;
  handle: string;
  verified: boolean;
};

export type AddSocialAccountInput = {
  platform: string;
  handle: string;
  
};