/* 텐트아래 캠지기(사장님) 모집 설정. 홈페이지 /undertent/partner.html 과 사장님 웹(신청 /tent/partner/apply, 관리 /tent/partner/)이 함께 읽는다.
   카카오톡 채널을 만들면 KAKAO_CHANNEL_URL 에 1:1 채팅 주소(예: "https://pf.kakao.com/_xxxxx/chat")만 넣고 main 에 푸시하면
   두 곳 모두 "카카오톡으로 문의하기" 버튼이 켜진다. 비어 있으면 "곧 열려요"로 보이고 메일 문의만 쓴다. */
window.UT_PARTNER_CONFIG = {
  KAKAO_CHANNEL_URL: "https://pf.kakao.com/_TqKDX/chat",
  CONTACT_EMAIL: "taketime.jd@gmail.com",
  APPLY_URL: "https://jdockko-robot.github.io/partner/",   // 사장님 페이지 쉬운 주소 (/partner/ 가 서버 신청·관리 화면으로 넘긴다)
};
