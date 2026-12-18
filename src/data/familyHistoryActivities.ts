export interface ActivitySection {
  readonly title: string;
  readonly activities: readonly string[];
}

export const FAMILY_HISTORY_ACTIVITIES: readonly ActivitySection[] = [
  {
    title: "Family Tree Work",
    activities: [
      "Complete my 4 generations of ancestors in the Family Tree.",
      "Add ancestors, relatives, and descendants to the Family Tree.",
      "Correct names, dates, places, and relationships.",
      "Merge duplicate records.",
      "Add photos, stories, documents, and audio recordings.",
      "Review and verify information submitted by others.",
    ],
  },
  {
    title: "Temple and Ordinance Work",
    activities: [
      "Find ancestors who need temple ordinances.",
      "Reserve temple ordinances for yourself.",
      "Share ordinance opportunities with family members or the temple system.",
      "Print temple cards or use FamilySearch's mobile temple features where available.",
    ],
  },
  {
    title: "Historical Record Research",
    activities: [
      "Attach records to ancestors in the Family Tree.",
      "Compare conflicting records to improve accuracy.",
      "Discover new relatives through indexed documents.",
    ],
  },
  {
    title: "Indexing and AI-Assisted Projects",
    activities: [
      "Volunteer to index historical records so they become searchable.",
      "Participate in reviewing AI-generated record extractions.",
      "Help improve record quality through validation projects.",
    ],
  },
  {
    title: "Family Discovery Activities",
    activities: [
      'Use "Relatives Around Me" to find connections with nearby Church members.',
      "Explore family lines with fan charts and relationship tools.",
      "Discover famous or notable relatives.",
      'Use "View My Relationship" to see how you are connected to ancestors or living relatives.',
    ],
  },
  {
    title: "Memories and Preservation",
    activities: [
      "Upload family photos.",
      "Record and preserve family stories.",
      "Digitize old documents.",
      "Create lasting archives of family history materials.",
    ],
  },
  {
    title: "Learning and Service",
    activities: [
      "Complete FamilySearch learning courses.",
      "Attend FamilySearch webinars and training events.",
      "Help ward or stake members with family history research.",
      "Serve as a family history consultant.",
    ],
  },
  {
    title: "Youth and Family Activities",
    activities: [
      "Prepare names for youth temple trips.",
      "Participate in family history challenges.",
      "Create ancestor story presentations.",
      "Interview living relatives and preserve their histories.",
    ],
  },
];
