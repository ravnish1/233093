export interface RegisterData {
  email: string;
  name: string;
  mobileNo: string;
  githubUsername: string;
  rollNo: string;
  accessCode: string;
}

export interface AuthData {
  email: string;
  name: string;
  rollNo: string;
  accessCode: string;
  clientID: string;
  clientSecret: string;
}

export interface Notification {
  ID: string;
  Type: 'Event' | 'Result' | 'Placement' | string;
  Message: string;
  Timestamp: string;
  // added locally
  isViewed?: boolean;
}
