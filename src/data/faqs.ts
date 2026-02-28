import { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    id: "f1",
    category: "서비스 이용",
    question: "닥터넷은 어떤 서비스인가요?",
    answer:
      "닥터넷은 의사 채용 전문 플랫폼으로, 전국 주요 병원의 채용공고를 확인하고 직접 지원할 수 있는 서비스입니다. 병원은 우수한 의료인을, 의사는 최적의 근무환경을 찾을 수 있도록 도와드립니다.",
    order: 1,
    isPublic: true,
  },
  {
    id: "f2",
    category: "서비스 이용",
    question: "서비스 이용 비용은 얼마인가요?",
    answer:
      "의사 회원의 채용공고 검색 및 지원은 무료입니다. 병원의 공고 등록 및 인재 매칭 서비스는 별도 문의해 주세요.",
    order: 2,
    isPublic: true,
  },
  {
    id: "f3",
    category: "회원가입",
    question: "회원가입은 어떻게 하나요?",
    answer:
      "홈페이지 상단의 '회원가입' 버튼을 클릭하여 기본 정보(이름, 이메일, 면허번호 등)를 입력하시면 됩니다. 면허번호 확인 후 서비스 이용이 가능합니다.",
    order: 3,
    isPublic: true,
  },
  {
    id: "f4",
    category: "회원가입",
    question: "비밀번호를 분실했습니다. 어떻게 하나요?",
    answer:
      "로그인 페이지에서 '비밀번호 찾기'를 클릭하고 가입 시 사용한 이메일을 입력하시면 비밀번호 재설정 링크가 발송됩니다.",
    order: 4,
    isPublic: true,
  },
  {
    id: "f5",
    category: "채용공고",
    question: "채용공고에 지원하려면 어떻게 해야 하나요?",
    answer:
      "로그인 후 원하는 채용공고의 '지원하기' 버튼을 클릭하시면 됩니다. 간단한 자기소개와 이력서를 첨부하여 지원할 수 있습니다.",
    order: 5,
    isPublic: true,
  },
  {
    id: "f6",
    category: "채용공고",
    question: "지원 후 결과는 어떻게 확인하나요?",
    answer:
      "마이페이지의 '지원 내역'에서 지원 상태를 확인할 수 있습니다. 상태가 변경되면 이메일로도 알림이 발송됩니다.",
    order: 6,
    isPublic: true,
  },
  {
    id: "f7",
    category: "기타",
    question: "개인정보는 어떻게 보호되나요?",
    answer:
      "닥터넷은 개인정보보호법에 따라 회원의 개인정보를 안전하게 관리합니다. 자세한 내용은 개인정보처리방침을 참고해 주세요.",
    order: 7,
    isPublic: true,
  },
  {
    id: "f8",
    category: "기타",
    question: "문의사항이 있으면 어떻게 연락하나요?",
    answer:
      "홈페이지의 '문의하기' 페이지를 통해 문의하시거나, 고객센터(1588-0000)로 전화 주시면 됩니다. 운영시간은 평일 09:00~18:00입니다.",
    order: 8,
    isPublic: true,
  },
];
