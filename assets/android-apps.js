// 안드로이드(갤럭시 등) 설치 파일 정보. scripts/home-apk.sh(텐트아래 저장소)가 android/version.json 과 같이 고친다. 손으로 고치지 않는다.
// 받기 주소는 버전이 바뀌어도 그대로다. 페이지는 열린 뒤 /android/version.json 을 읽어 다시 맞춘다(beta-install.js).
window.ANDROID_APPS = {
  krnavi:    { version: "0.2 (161)", size: "47MB" },
  undertent: { version: "0.2 (28)", size: "30MB" }
};
