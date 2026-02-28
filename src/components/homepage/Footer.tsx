import Link from "next/link";
import { Stethoscope } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Stethoscope className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-bold text-blue-600">닥터넷</span>
            </div>
            <p className="text-sm text-gray-500">
              병원과 의사를 연결하는
              <br />
              전문 채용 플랫폼
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">서비스</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/jobs" className="hover:text-blue-600">
                  채용공고
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600">
                  회사소개
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600">
                  상담신청
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">고객지원</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/notice" className="hover:text-blue-600">
                  공지사항
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-blue-600">
                  자주묻는질문
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600">
                  문의하기
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">연락처</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>전화: 1588-0000</li>
              <li>이메일: info@doctornet.co.kr</li>
              <li>
                운영시간: 평일 09:00~18:00
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; 2026 닥터넷. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-400">
            <Link href="#" className="hover:text-blue-600">
              이용약관
            </Link>
            <Link href="#" className="hover:text-blue-600">
              개인정보처리방침
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
