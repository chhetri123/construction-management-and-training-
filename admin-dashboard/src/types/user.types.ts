import { Course } from "./course.types";
import { Schedule } from "./schedule.types";
import { Pagination } from "./pagination.types";

export interface Enrollment {
  _id: string;
  user: User;
  course: Course;
  schedule: Schedule;
  createdAt: string;
  updatedAt: string;
}
export type UserStatus = "active" | "banned" | "deactivated";
export interface User {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  kyc_verified: boolean;
  profile_url: string;
  provider: string;
  role: "student" | "admin" | "instructor";
  createdAt: string;
  updatedAt: string;
  kyc: Kyc | null;
  status: UserStatus;
  language: string;
}

export interface UserByIdResponse {
  message: string;
  status: string;
  data: {
    user: User;
  };
}

export interface Kyc {
  _id: string;
  legal_name: string;
  birth_date: string;
  birth_place: string;
  gender: "male" | "female";
  nationality?: string;
  residential_status: string;
  current_address: {
    country: string;
    state: string;
    street_address: string;
    street_name?: string;
    room?: string;
    flat?: string;
    block?: string;
    building_name?: string;
    district?: string;
    territory?: string;
  };
  hongkong_id?: string;
  passport_number?: string;
  permanent_address: {
    country: string;
    state: string;
    street_address: string;
    street_name?: string;
    room?: string;
    flat?: string;
    block?: string;
    building_name?: string;
    district?: string;
    territory?: string;
  };
  user: Partial<User>;
  passport_doc?: string;
  proof_address_doc?: string;
  passport_profile?: string;
  phone_no: string;
  emergency_no?: string;
  home_no?: string;
  phone_code?: string;
  status: string;
  additional_documents?: {
    doc_url: string;
  }[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UserQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: string;
  status?: string;
}

export interface UserResponse {
  message: string;
  status: string;
  data: {
    results: User[];
    pagination: Pagination;
  };
}

export interface StudentDetailsResponse {
  message: string;
  status: string;
  data: {
    user: User;
    enrollments: Enrollment[];
  };
}

export interface KycResponse {
  message: string;
  status: string;
  data: {
    results: Kyc[];
    pagination: Pagination;
  };
}
export interface KycUserResponse {
  message: string;
  status: string;
  data: Kyc;
}
export interface KycDeleteResponse {
  message: string;
  status: string;
}

export interface KycVerificationResponse {
  message: string;
  status: string;
  data: {
    kyc: Kyc;
  };
}

export interface TutorDetailsResponse {
  message: string;
  status: string;
  data: {
    tutor: User;
    scheduledCourses: Schedule[];
  };
}

export interface UserFormData {
  legal_name: string;
  phone_no: string;
  email: string;
  phone_code: string;
  gender: "male" | "female";
  residential_status: "resident" | "non-resident";
  languages?: string;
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
  birth_date: string;
  birth_place: string;
  nationality?: string;
  hongkong_id: string;
  passport_number: string;
  passport_doc?: string | File;
  proof_address_doc?: string | File;
  passport_profile?: string | File;
  additional_documents?: (File | string)[] | File | string;
  language?: string;
  role: "tutor" | "student";
}

export interface UserFormValues {
  fullName: string;
  phoneCode: string;
  mobileNumber: string;
  email: string;
  gender: "male" | "female";
  birth_date: string;
  birth_place: string;
  nationality: string;
  residentialStatus: "resident" | "non-resident";
  currentCountry: string;
  currentState: string;
  currentStreetAddress: string;
  currentStreetName: string;
  currentRoom: string;
  currentFlat: string;
  currentBlock: string;
  currentBuildingName: string;
  currentDistrict: string;
  currentTerritory: string;
  permanentCountry: string;
  permanentState: string;
  permanentStreetAddress: string;
  permanentStreetName: string;
  permanentRoom: string;
  permanentFlat: string;
  permanentBlock: string;
  permanentBuildingName: string;
  permanentDistrict: string;
  permanentTerritory: string;
  hongkongIdNumber: string;
  passportNumber: string;
  passportCopy: File | string;
  proofAddress: File | string;
  language?: string;
  ppSizePhoto: File | string;
  additionalDocuments?: (File | string)[] | File | string;
  sameAsCurrentAddress?: boolean;
}

export interface UserUploadFiles {
  passport_doc?: File;
  passport_profile?: File;
  proof_address_doc?: File;
  additional_documents?: File | File[];
}
export interface UserUploadResponse {
  success: boolean;
  message: string;
  data: {
    passport_doc?: string;
    passport_profile?: string;
    proof_address_doc?: string;
    additional_documents?: string | string[];
  };
}
