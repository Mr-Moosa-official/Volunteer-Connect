import type { Opportunity, Organization, Volunteer } from './types';

export const organizations: Organization[] = [
  {
    id: 'org1',
    name: 'Green Earth Society',
    logoId: 'org-logo-1',
    description: 'Dedicated to environmental conservation and sustainability projects.',
  },
  {
    id: 'org2',
    name: 'Paws & Claws',
    logoId: 'org-logo-2',
    description: 'A non-profit animal rescue and shelter.',
  },
  {
    id: 'org3',
    name: 'Future Leaders Initiative',
    logoId: 'org-logo-3',
    description: 'Providing educational support and mentorship to youth.',
  },
  {
    id: 'org4',
    name: 'Healthy Community Project',
    logoId: 'org-logo-4',
    description: 'Promoting health and wellness through community outreach.',
  },
  {
    id: 'org5',
    name: 'City Changers',
    logoId: 'org-logo-5',
    description: 'Working on urban renewal and community building projects.',
  },
];

export const opportunities: Opportunity[] = [
  {
    id: 'opp1',
    title: 'Community Garden Cleanup',
    organizationId: 'org1',
    shortDescription: 'Help us tidy up our community garden for the spring season. A great way to get outdoors and meet new people.',
    description:
      'Join the Green Earth Society for our annual Community Garden Cleanup. We will be weeding, planting new flowers, and preparing the soil for the upcoming season. This is a family-friendly event, and no prior gardening experience is required. Please bring gloves if you have them. Refreshments will be provided.',
    category: 'Environment',
    location: 'New York, NY',
    date: '2024-09-15',
    requiredSkills: ['Gardening', 'Teamwork'],
    imageId: 'community-garden',
  },
  {
    id: 'opp2',
    title: 'Weekend Beach Patrol',
    organizationId: 'org1',
    shortDescription: 'Join our weekend patrol to help keep our local beaches clean and beautiful for everyone to enjoy.',
    description:
      'Our beautiful coastlines are in need of your help! As part of the Weekend Beach Patrol, you will walk along the shore to collect litter and record data on the types of waste found. This data is crucial for our advocacy work to reduce plastic pollution. The patrol happens every Saturday morning.',
    category: 'Environment',
    location: 'San Francisco, CA',
    date: '2024-09-21',
    requiredSkills: ['Walking', 'Data Collection'],
    imageId: 'beach-cleanup',
  },
  {
    id: 'opp3',
    title: 'Dog Walker & Socializer',
    organizationId: 'org2',
    shortDescription: 'Spend time with our shelter dogs, taking them for walks and giving them much-needed attention.',
    description:
      'Our dogs at Paws & Claws are always excited to see new faces! We are looking for volunteers to walk, play, and socialize with our resident dogs. This helps them stay happy and healthy, and makes them more adoptable. Shifts are available 7 days a week.',
    category: 'Animals',
    location: 'Chicago, IL',
    date: '2024-10-01',
    requiredSkills: ['Animal Handling', 'Patience'],
    imageId: 'animal-shelter',
  },
  {
    id: 'opp4',
    title: 'After-School Tutoring',
    organizationId: 'org3',
    shortDescription: 'Help students with their homework and provide mentorship in our after-school program.',
    description:
      'Become a mentor and tutor for students in our community. The Future Leaders Initiative needs volunteers to help with homework, reading, and math skills for elementary and middle school students. Make a direct impact on a child\'s educational journey. Sessions run on weekday afternoons.',
    category: 'Education',
    location: 'New York, NY',
    date: '2024-09-10',
    requiredSkills: ['Tutoring', 'Mentorship', 'Patience'],
    imageId: 'tutoring-kids',
  },
  {
    id: 'opp5',
    title: 'Community Health Fair Assistant',
    organizationId: 'org4',
    shortDescription: 'Assist in setting up and running our annual community health fair, providing vital health information.',
    description:
      'The Healthy Community Project is hosting its annual health fair, and we need your help to make it a success! Volunteers will assist with setup, registration, directing attendees, and distributing information. This is a great opportunity to learn more about public health.',
    category: 'Healthcare',
    location: 'Remote',
    date: '2024-10-12',
    requiredSkills: ['Communication', 'Organization'],
    imageId: 'health-fair',
  },
  {
    id: 'opp6',
    title: 'Food Bank Distribution',
    organizationId: 'org5',
    shortDescription: 'Help sort and distribute food donations to families in need at our downtown food bank.',
    description:
      'Join City Changers at our central food bank to help us fight hunger in our community. Volunteers are needed to sort incoming donations, pack food boxes for families, and assist with distribution during our open hours. Your help is essential to our operations.',
    category: 'Community',
    location: 'Chicago, IL',
    date: '2024-09-25',
    requiredSkills: ['Organization', 'Teamwork'],
    imageId: 'food-bank',
  },
];

export const volunteerProfile: Volunteer = {
  id: 'vol1',
  name: 'Alex Doe',
  avatarId: 'user-avatar-1',
  skills: ['Gardening', 'Teamwork', 'Communication', 'Organization'],
  interests: ['Environment', 'Community Work', 'Sustainability', 'Animals'],
  experience: 'I have been an active volunteer for several years, primarily focusing on environmental projects like tree planting and community gardening. I also have experience working in teams and organizing small-scale events. I am passionate about making a tangible difference in my local community and protecting the environment.',
};
