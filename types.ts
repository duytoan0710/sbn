export interface PersonalInfo {
  fullName: string;
  dob: string;
  gender: 'Nam' | 'Nữ' | '';
  school: string;
  class: string;
  photo: string | null;
  favoriteFoods: string;
  favoriteColors: string;
  favoriteToys: string;
  allergies: string;
  selfCareSkills: string;
}

export interface ParentInfo {
  fullName: string;
  occupation: string;
  educationLevel: string;
  phone: string;
  email: string;
  workplace: string;
}

export interface FamilyInfo {
  father: ParentInfo;
  mother: ParentInfo;
  birthOrder: string;
  numberOfFamilyMembers: string;
  familyPhoto: string | null;
}

export interface AddressInfo {
    permanentAddress: string;
    temporaryAddress: string;
    mainContactPhone: string;
}

export interface TeacherInfo {
    id: string;
    name: string;
    phone: string;
    email: string;
}

// key is month number (e.g., 9 for September)
export interface WeeklyAssessments {
    [month: number]: [string[], string[], string[], string[]]; // Array of 4 image string arrays for 4 weeks
}

export interface MonthlyAssessment {
    photo: string | null;
    teacherComment: string;
    teacherSignature: string;
    parentFeedback: string;
    parentSignature: string;
}

export interface MonthlyAssessments {
    // key is month number (e.g., 9 for September)
    [month: number]: MonthlyAssessment;
}

export type HealthStatus = 'Bình thường' | 'SDD nhẹ cân' | 'SDD thể thấp còi' | 'Béo phì' | '';

export interface EndOfYearReview {
    physical: {
        weight: number | '';
        height: number | '';
        healthStatus: HealthStatus;
        grossMotorSkills: string;
        fineMotorSkills: string;
        routines: string;
    };
    cognitive: string;
    language: string;
    socialEmotional: string;
    aesthetic: string;
    teacherReview: string;
    teacherSignature: string;
    principalFeedback: string;
    principalSignature: string;
}

export interface ChildNgoanRecord {
  id: string; // Student's unique ID
  recordId: string;
  schoolYear: string;
  preschoolStage: 'Nhà trẻ' | 'Mẫu giáo' | ''; // Keep for filtering
  
  // Re-structured data
  personalInfo: PersonalInfo;
  familyInfo: FamilyInfo;
  addressInfo: AddressInfo;
  teachers: TeacherInfo[];
  weeklyAssessments: WeeklyAssessments;
  monthlyAssessments: MonthlyAssessments;
  endOfYearReview: EndOfYearReview;
}