import { Notice } from "@/types";

export const notices: Notice[] = [
  {
    id: "n1",
    title: "닥터넷 서비스 오픈 안내",
    content:
      "안녕하세요. 닥터넷이 정식 서비스를 시작합니다.\n\n닥터넷은 병원과 의사를 연결하는 전문 채용 플랫폼으로, 전국 주요 병원의 채용공고를 한눈에 확인하실 수 있습니다.\n\n많은 이용 부탁드립니다.",
    isPinned: true,
    isPublic: true,
    createdAt: "2026-01-01",
  },
  {
    id: "n2",
    title: "2026년 상반기 채용 일정 안내",
    content:
      "2026년 상반기 주요 병원별 채용 일정을 안내드립니다.\n\n- 서울대학교병원: 2월~3월\n- 세브란스병원: 3월~4월\n- 분당서울대학교병원: 2월~5월\n\n자세한 내용은 채용공고 페이지를 참고해 주세요.",
    isPinned: true,
    isPublic: true,
    createdAt: "2026-01-15",
  },
  {
    id: "n3",
    title: "회원 가입 시 유의사항",
    content:
      "회원 가입 시 다음 사항을 확인해 주세요.\n\n1. 의사 면허번호는 정확히 입력해 주세요.\n2. 본인 인증이 필요합니다.\n3. 이메일 인증 후 서비스 이용이 가능합니다.",
    isPinned: false,
    isPublic: true,
    createdAt: "2026-01-20",
  },
  {
    id: "n4",
    title: "개인정보처리방침 개정 안내",
    content:
      "개인정보처리방침이 2026년 3월 1일부터 개정됩니다.\n\n주요 변경 사항:\n- 개인정보 보유 기간 변경\n- 제3자 제공 항목 추가\n\n자세한 내용은 개인정보처리방침 페이지를 참고해 주세요.",
    isPinned: false,
    isPublic: true,
    createdAt: "2026-02-15",
  },
  {
    id: "n5",
    title: "시스템 점검 안내 (2/28)",
    content: "2026년 2월 28일 새벽 2시~6시까지 시스템 점검이 예정되어 있습니다.",
    isPinned: false,
    isPublic: true,
    createdAt: "2026-02-25",
  },
];
