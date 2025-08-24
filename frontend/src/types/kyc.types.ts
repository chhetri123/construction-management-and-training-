export interface KYCData {
  legal_name: string;
  phone_no: string;
  email: string;
  gender: "male" | "female";
  residential_status: "resident" | "non-resident";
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
  phone_code: string;
  hongkong_id: string;
  passport_number: string;
  passport_doc: string;
  passport_profile: string;
  proof_address_doc: string;
  additional_documents: {
    doc_url: string;
  }[];
}

export interface KYCSubmissionData {
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: "male" | "female";
  residentialStatus: "resident" | "non-resident";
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
  phone_code: string;
  birth_date: string;
  birth_place: string;
  nationality: string;
  hongkongIdNumber: string;
  passportNumber: string;
  passportCopy?: string | File;
  proofAddress?: string | File;
  ppSizePhoto?: string | File;
  additionalDocuments?: (string | File)[] | string | File;
}

export interface KYCUploadResponse {
  success: boolean;
  message: string;
  data: {
    passport_doc?: string;
    passport_profile?: string;
    proof_address_doc?: string;
    additional_documents?: string[];
  };
}

export interface KYCSubmitResponse {
  success: boolean;
  message: string;
  data: {
    kyc: KYCData;
  };
}

export interface KYCUploadFiles {
  passport_doc?: File;
  passport_profile?: File;
  proof_address_doc?: File;
  additional_documents?: File | File[];
}
