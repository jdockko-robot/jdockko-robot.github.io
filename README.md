# jdockko-robot.github.io

JD 앱 소개 홈페이지(GitHub Pages). main 에 머지하면 바로 공개된다.

## 그림 설치 안내 (지인·가족에게 보내는 주소)

| 받는 사람 | 주소 | 카톡용 안내 그림 |
|---|---|---|
| 아이폰 | https://jdockko-robot.github.io/iphone | `assets/guide/kakao-iphone.png` |
| 안드로이드(갤럭시 등) | https://jdockko-robot.github.io/android | `assets/guide/kakao-android.png` |

앱 2개를 한 화면에서 차례로 깐다. 앱 하나만 보낼 때는 아래 짧은 주소를 쓴다. 꾸밈과 그림은 `assets/guide/`.
버튼은 색이나 위치로 부르지 않고 화면에 실제로 나오는 이름을 그대로 쓴다(아이폰 ‘수락’ → ‘설치’, 갤럭시 ‘열기’ → ‘설정’ → ‘이 출처 허용’ → ‘설치’). 초대 코드는 쓰지 않는다.

## 베타 설치 짧은 주소

어느 기기에서 열든 '아이폰용 받기'와 '안드로이드용 받기'를 함께 보여 준다(지금 기기 것이 위). 자동으로 넘기지 않는다.

| 한쪽에만 보낼 때 | 독고드라이브 | 텐트아래 |
|---|---|---|
| 안드로이드용 (독고드라이브: 테스터 신청 + 설치 파일 받기 / 텐트아래: 테스터 신청 → 테스터 등록(구글 그룹 가입) → 테스트 참여 → 플레이 설치) | https://jdockko-robot.github.io/dockko/android | https://jdockko-robot.github.io/tent/android |
| 아이폰용 (버튼 두 개: ① TestFlight 설치 ② 앱 설치) | https://jdockko-robot.github.io/dockko/iphone | https://jdockko-robot.github.io/tent/iphone |

`/dockko/galaxy`, `/tent/galaxy` 는 android 주소로 넘기는 다른 이름이다.
옛 철자 `/dokgo/`, `/dokgo/iphone/`, `/dokgo/android/`, `/dokgo/galaxy/` 는 `/dockko/…` 로 넘기는 작은 페이지다(이미 보낸 링크용, 지우지 않는다).
홈(`/`) 순서: 앱 소개(`#apps`) → 앱 하나씩 받기(`#install`) → 두 앱 한 번에 받기(`#both`, /iphone·/android) → 후원 → 연락처.
소개 페이지(`/krnavi/`, `/undertent/`) 순서: 소개 → 설치하기(`#install`) → 문의·약관. 받기 버튼은 `#install` 에만 두고 맨 위에는 그리로 내려가는 작은 '설치하기'만 둔다.
안드로이드 테스터 신청 칸(꾸밈 `assets/beta-install.css`, 보내기 `assets/tester-signup.js`)은 12-28(항목 230)부터 앱마다 `#install` 의 안드로이드 칸 안에 그 앱 전용으로 둔다(따로 있던 '안드로이드 테스터 모집' 카드는 없앰). `#tester` 는 홈에서는 앱 카드 묶음, `/krnavi/`·`/undertent/` 에서는 그 앱의 안드로이드 칸이다. 순서(12-29 오너, 항목 199: 신청자가 스스로 테스터가 된다): ① Gmail 넣고 '신청하기' → 그 자리 상자에 단추가 나온다 ② '테스터 등록하기'(groups.google.com/g/dockko-undertent-testers, 누구나 가입) → '그룹 가입' ③ '앱이름 테스트 참여'(play.google.com/apps/testing/패키지) → '테스터 되기' ④ 플레이 '설치'. 단추는 신청 뒤 상자에만 두고 페이지 차례 글에는 단추 이름만 적는다. 상자 번호는 차례 글에 맞춰 2부터 센다. 이 브라우저에서 그 앱을 신청한 적이 있으면 화면을 열 때 상자를 다시 보여 준다(localStorage, 주소 없이 앱 이름만). 테스터에게 보이는 글에서 '그룹'은 구글 단추 이름 '그룹 가입'에만 쓴다. 그룹 설정은 회원 보기·글 올리기 소유자만, 가입은 '누구나 가입'이어야 한다. 서버 신청 기록은 그대로 두어 맥 자동화가 예비로 그룹에 넣는다. 맨 위에는 '설치하기' 밑에 그리로 내려가는 작은 글 링크(`.tester-jump`)만 둔다. 메일은 약속하지 않는다.
`#install` 은 앱마다 아이폰 칸(1 TestFlight 깔기, 2 앱 깔기)과 안드로이드 칸(테스터 신청) 두 칸이다. 독고드라이브 설치 파일은 플레이 테스트가 열리기 전까지 안드로이드 칸 맨 아래 칸(`details.dl-apk`, 지금은 펴 둠)에 둔다. 폰에서는 다른 기기 칸이 버튼 하나로 줄어든다.

짧은 주소의 아이폰용 받기 버튼과 모든 아이폰 QR 은 `/dockko/iphone`, `/tent/iphone` 화면으로 간다. TestFlight 를 먼저 열면 초대 코드를 넣으라는 화면에서 막히는 일이 있어 바로 넘기지 않는다. 이미 보낸 주소라 바꾸거나 지우지 않는다.

| 앱 | 짧은 주소 | 아이폰 화면의 '앱 이름 깔기'가 여는 곳 |
|---|---|---|
| 독고드라이브 | https://jdockko-robot.github.io/dockko | https://testflight.apple.com/join/8meCASGn |
| 텐트아래 | https://jdockko-robot.github.io/tent | https://testflight.apple.com/join/KkTCuxxK |

옛 주소 `/dokgo` 는 이미 보낸 링크가 있어 `/dockko` 로 넘기기만 한다(`dokgo/index.html`, 지우지 않는다).

TestFlight 링크가 바뀌면 `index.html`, `krnavi/index.html`, `undertent/index.html`, `iphone/index.html`, `dockko/iphone/index.html`, `tent/iphone/index.html` 의 앱 깔기 버튼을 같이 고친다.

설치 묶음 꾸밈은 `assets/beta-install.css`, 기기 구분(아이폰/안드로이드/컴퓨터/카톡 안 브라우저)은 `assets/beta-install.js`.

## 안드로이드 설치 파일 바꾸기

설치 파일(APK)은 git 에 넣지 않고 이 저장소의 GitHub Release `android` 에 고정된 이름으로 올린다. 받기 주소는 늘 같다.

- https://github.com/jdockko-robot/jdockko-robot.github.io/releases/download/android/krnavi-android.apk
- https://github.com/jdockko-robot/jdockko-robot.github.io/releases/download/android/undertent-android.apk

안드로이드 새 시험판(갤럭시·플레이 내부 시험)을 낼 때마다 같은 빌드로 바로 바꾼다(오너 12-26). **텐트아래는 12-28(항목 231)에 멈춤**: 홈페이지에서 텐트아래 설치 파일 받기를 뺐고 플레이 테스터로만 받는다. 마지막 판은 1.0 (37): 옛 파일 사용자에게 플레이로 옮기라는 안내를 넣은 판을 12-28 에 한 번 더 올렸다. 그 뒤로 텐트아래 설치 파일과 `android/version.json` 의 텐트아래 번호는 올리지 않는다. 옛 받기 주소(`undertent-android.apk`)는 옛 링크용으로 지우지 않는다. 독고드라이브는 플레이 검토가 끝날 때까지 그대로. 손으로 하지 않고 텐트아래 저장소의 스크립트로 한 번에:

```
scripts/home-apk.sh undertent --note "바뀐 점 한 줄"                       # 텐트아래 저장소 작업 폴더에서
KRNAVI_DIR=<독고 안드로이드 브랜치 폴더> scripts/home-apk.sh krnavi --note "…"
scripts/home-apk.sh undertent --test-release apk-test-1 # 임시 release 로 시험만 (진짜 android 는 그대로)
```

스크립트가 하는 일: arm64 전용 release 빌드(서명은 앱 저장소 설정 그대로) → 검사(패키지, versionCode 가 지금 판보다 큼, arm64 전용, debuggable 아님, 서명 인증서가 지금 판과 같음) → `android` release 에 임시 이름으로 올려 받아 보고, 옛 파일을 지우고 이름을 바꿈(실패하면 옛 apk 로 되돌림) → 받기 주소에서 다시 받아 sha256·versionCode(aapt2) 확인 → 이 저장소 `android/version.json`·`assets/android-apps.js` 를 고쳐 PR.

- `android/version.json`: 앱별 versionCode·versionName·apk 주소·용량·바뀐 점 한 줄. 두 안드로이드 앱이 켤 때(하루 한 번) 읽어 내 버전보다 크면 '새 버전이 나왔어요' 창을 띄운다(Play 스토어로 깐 앱은 빼고). 그래서 apk 를 올린 **뒤에** 고친다.
- 받기 페이지의 '버전 … · …MB' 줄은 `assets/android-apps.js` 로 먼저 그리고, 열린 뒤 `version.json` 을 읽어 맞춘다(`assets/beta-install.js`).
- Play 스토어에 나오면 버튼 주소를 스토어로 바꾼다. Play 앱 서명은 구글 키라 여기서 받은 앱과 서로 덮어 깔 수 없다(받기 안내 밑 한 줄이 그 안내).

## 단톡방·카톡에 붙이는 안내 문구

독고드라이브:

```
🚗 독고드라이브 베타 (초대 코드 필요 없어요)

[아이폰]
아래 링크를 열고 버튼 두 개를 차례로 누르기 (카톡이면 오른쪽 아래 메뉴 → 'Safari로 열기' 먼저)
   https://jdockko-robot.github.io/dockko/iphone
① 'TestFlight 깔기' → 설치한 뒤 열지 말고 링크 화면으로 돌아오기
② '독고드라이브 깔기' → '수락', '설치'
※ 코드를 넣으라는 화면이 나오면 닫고 '독고드라이브 깔기'를 다시 누르기

[안드로이드 (갤럭시 등)]
① 아래 링크 열기 → '독고드라이브 받기' (카톡이면 '인터넷 앱으로 열기' 먼저)
   https://jdockko-robot.github.io/dockko/android
② 받은 파일 '열기' → '설정' → '이 출처 허용' 켜기
③ '설치' 누르면 끝!
```

텐트아래:

```
⛺ 텐트아래 베타 (초대 코드 필요 없어요)

[아이폰]
아래 링크를 열고 버튼 두 개를 차례로 누르기 (카톡이면 오른쪽 아래 메뉴 → 'Safari로 열기' 먼저)
   https://jdockko-robot.github.io/tent/iphone
① 'TestFlight 깔기' → 설치한 뒤 열지 말고 링크 화면으로 돌아오기
② '텐트아래 깔기' → '수락', '설치'
※ 코드를 넣으라는 화면이 나오면 닫고 '텐트아래 깔기'를 다시 누르기

[안드로이드 (갤럭시 등)]
① 아래 링크 열기 → '테스터 신청하기' → 플레이 스토어에 쓰는 Gmail 넣고 '신청하기'
   https://jdockko-robot.github.io/tent/android
② '테스터 등록하기' → '그룹 가입' → 뜨는 창에서 한 번 더 '그룹 가입' (플레이 스토어에 쓰는 같은 구글 계정으로)
   https://groups.google.com/g/dockko-undertent-testers
   ※ '권한이 없습니다'만 나오면 크롬에서 열고 오른쪽 위 '로그인'부터
③ '텐트아래 테스트 참여' → '테스터 되기'
   https://play.google.com/apps/testing/com.jdockko.undertent
④ 플레이 스토어에서 '설치' 누르면 끝! (새 버전도 저절로 와요)
```

자세한 그림 설명: https://jdockko-robot.github.io/#install
