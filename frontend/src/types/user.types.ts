export interface KYCDocument {
  id: string;
  type:
    | "passport"
    | "national_id"
    | "driver_license"
    | "utility_bill"
    | "bank_statement";
  document_url: string;
  status: "pending" | "approved" | "rejected";
  uploaded_at: string;
  verified_at?: string;
  rejection_reason?: string;
}

export type UserStatus = "active" | "banned" | "deactivated";
export interface KYCPersonalInfo {
  full_name: string;
  date_of_birth: string;
  nationality: string;
  gender: "male" | "female" | "other";
  occupation: string;
  address: {
    street: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
  };
}

export interface KYC {
  _id: string;
  user: string;
  legal_name: string;
  birth_date: string;
  birth_place: string;
  gender: "male" | "female" | "other";
  nationality: string;
  marital_status: string;
  residential_status: string;
  permanent_addressHK: string;
  hongkong_id: string;
  passport_number: string;
  phone_code: string;
  permanent_address: {
    country: string;
    state: string;
    street_address: string;
    street_name: string;
    room: string;
    flat: string;
    block: string;
    building_name: string;
    district: string;
    territory: string;
  };
  current_address: {
    country: string;
    state: string;
    street_address: string;
    street_name: string;
    room: string;
    flat: string;
    block: string;
    building_name: string;
    district: string;
    territory: string;
  };
  passport_doc: string;
  proof_address_doc: string;
  passport_profile: string;
  phone_no: string;
  emergency_no: string;
  home_no: string;
  status: "pending" | "verified" | "rejected";
  additional_documents: any[];
  __v: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  address: string;
  kyc_verified: boolean;
  createdAt: string;
  role: string;
  status: UserStatus;
  profile_url: string;
  kyc: KYC | null;
  last_login?: string;
}

export interface UserProfileResponse {
  status: "success" | "error";
  message: string;
  data: {
    user: UserProfile;
  };
}

export interface UpdateUserProfileData {
  first_name?: string;
  last_name?: string;
  phone?: string;
  address?: string;
  profile_url?: string;
}

export interface UpdateUserProfileResponse {
  status: "success" | "error";
  message: string;
  data: {
    user: UserProfile;
  };
}

export interface EnrolledCourse {
  course: {
    id: string;
    title: string;
    slug: string;
    duration: string;
    price: number;
    thumbnail_img: string;
    syllabus: number;
  };
  status: "running" | "upcoming" | "completed";
  enrolledAt: string;
}
export interface EnrolledCoursesResponse {
  status: "success" | "error";
  message: string;
  data: {
    enrolledCourses: EnrolledCourse[];
    totalEnrollments: number;
  };
}
