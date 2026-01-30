export type Organization = {
  id: string;
  name: string;
  logoId: string;
  description: string;
};

export type Opportunity = {
  id: string;
  title: string;
  organizationId: string;
  description: string;
  shortDescription: string;
  category: 'Community' | 'Environment' | 'Animals' | 'Education' | 'Healthcare';
  location: string;
  date: string;
  requiredSkills: string[];
  imageId: string;
};

export type Volunteer = {
  id: string;
  name: string;
  avatarId: string;
  skills: string[];
  interests: string[];
  experience: string;
};
