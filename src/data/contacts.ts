import { Contact } from "@/types";

export const contacts: Contact[] = [
  {
    id: "c1",
    name: "박정수",
    phone: "010-1111-2222",
    email: "js.park@email.com",
    message: "내과 전문의입니다. 서울 지역 상근 채용에 관심이 있습니다. 상담 부탁드립니다.",
    status: "완료",
    createdAt: "2026-02-10",
  },
  {
    id: "c2",
    name: "김혜진",
    phone: "010-3333-4444",
    email: "hj.kim@email.com",
    message: "소아과 비상근 근무를 찾고 있습니다. 주 2일 가능한 곳이 있는지 문의합니다.",
    status: "처리중",
    createdAt: "2026-02-18",
  },
  {
    id: "c3",
    name: "이동현",
    phone: "010-5555-6666",
    email: "dh.lee@email.com",
    message: "제주 지역 병원으로 이직을 고려중입니다. 관사 지원 가능한 곳이 있을까요?",
    status: "접수",
    createdAt: "2026-02-25",
  },
  {
    id: "c4",
    name: "신미경",
    phone: "010-7777-8888",
    email: "mk.shin@email.com",
    message: "병원 채용공고 등록 방법에 대해 문의드립니다.",
    status: "접수",
    createdAt: "2026-02-27",
  },
];
