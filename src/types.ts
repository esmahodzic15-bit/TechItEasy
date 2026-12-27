export type Availability = "Weekdays" | "Weekends" | "Flexible";

export type CategoryItem = {
  icon: string;
  name: string;
  description: string;
};

export type Volunteer = {
  id: string;
  name: string;
  phone: string;
  skills: string[];
  availability: Availability | string;
  city: string;
  status: "approved" | "pending";
  available: boolean;
  demo?: boolean;
};

export type CallbackRequest = {
  id: string;
  name: string;
  phone: string;
  problem: string;
  description: string;
  done: boolean;
};

export type TutorialItem = {
  title: string;
  steps: string[];
};