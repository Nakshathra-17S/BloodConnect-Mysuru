export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type TalukId =
  | 'mysuru-urban'
  | 'mysuru-rural'
  | 'nanjangud'
  | 'hunsur'
  | 'kr-nagar'
  | 'periyapatna'
  | 'hd-kote'
  | 't-narasipura'
  | 'saragur';

export type PageId =
  | 'home'
  | 'find-donors'
  | 'request-blood'
  | 'become-donor'
  | 'emergency-feed'
  | 'awareness'
  | 'about'
  | 'contact'
  | 'admin';

export type Language = 'en' | 'kn';

export type UrgencyLevel = 'critical' | 'urgent' | 'scheduled';

export type RequestStatus = 'active' | 'accepted' | 'fulfilled';

export interface Donor {
  id: string;
  name: string;
  age: number;
  bloodGroup: BloodGroup;
  taluk: TalukId;
  locality: string;
  pincode: string;
  phone: string;
  lastDonationDate: string | null; // YYYY-MM-DD or null if first-time
  available: boolean;
  verified: boolean;
  donationsCount: number;
  acceptedRequestIds: string[];
  createdAt: string;
}

export interface BloodRequest {
  id: string;
  patientName: string;
  bloodGroup: BloodGroup;
  unitsNeeded: number;
  unitsFulfilled: number;
  taluk: TalukId;
  hospital: string;
  pincode: string;
  urgency: UrgencyLevel;
  contactName: string;
  phone: string;
  notes: string;
  createdAt: string;
  expiresAt: string; // ISO string for countdown timer
  status: RequestStatus;
  acceptedByDonorName?: string;
  acceptedByDonorPhone?: string;
}

export interface TalukMeta {
  id: TalukId;
  nameEn: string;
  nameKn: string;
  pincodeRange: string;
  sampleLocality: string;
  mapX: number; // SVG percentage 0-100
  mapY: number; // SVG percentage 0-100
  hospitals: string[];
}
