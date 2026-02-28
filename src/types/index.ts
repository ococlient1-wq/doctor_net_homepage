export interface Job {
  id: string;
  hospitalId: string;
  title: string;
  department: string;
  employmentType: "상근" | "비상근" | "당직" | "파트";
  region: string;
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  isPublic: boolean;
  priority: number;
  status: "모집중" | "마감" | "대기";
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  region: string;
  scale: string;
  description: string;
  imageUrl: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  licenseNumber: string;
  specialty: string;
  experience: number;
  status: "활성" | "비활성" | "차단";
  createdAt: string;
}

export interface Application {
  id: string;
  doctorId: string;
  jobId: string;
  message: string;
  resumeUrl: string;
  status: "접수" | "검토중" | "면접예정" | "채용확정" | "불합격";
  createdAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  linkUrl: string;
  isActive: boolean;
  order: number;
  createdAt: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  isPublic: boolean;
  createdAt: string;
}

export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
  isPublic: boolean;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: "접수" | "처리중" | "완료";
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "슈퍼관리자" | "일반관리자";
  status: "활성" | "비활성";
  createdAt: string;
}
