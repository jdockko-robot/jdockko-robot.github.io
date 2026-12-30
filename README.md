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

12-31(항목 270)부터 모든 설치 화면과 전용 주소(`/dockko`, `/tent`, `/dockko/iphone`, `/dockko/android`, `/tent/iphone`, `/tent/android`, `/iphone`, `/android`)는 QR 없이 **한 카드 안에서 두 줄 안내(Android(갤럭시) Gmail 신청 / iOS(아이폰) 이메일 필요 없음 강조) → iOS(아이폰) 바로 받기 상자 → Android(갤럭시) Gmail 신청 → 신청 성공 뒤 Android(갤럭시) 설치 단계만 표시** 흐름으로 통일됐다. 넓은 화면에서는 단일 앱·전용 페이지 카드 안의 iOS(아이폰)/Android(갤럭시) 칸을 나란히 둔다. 기존 주소는 404가 되지 않도록 그대로 유지한다.

- `/dockko`, `/dockko/iphone`, `/dockko/android`: 독고드라이브 한 카드(iOS(아이폰) 바로 설치 + Android(갤럭시) Gmail 신청 후 설치 파일 받기·테스터 등록·테스트 참여)
- `/tent`, `/tent/iphone`, `/tent/android`: 텐트아래 한 카드(iOS(아이폰) 바로 설치 + Android(갤럭시) Gmail 신청 후 테스터 등록·테스트 참여, 파일 받기 없음)
- `/iphone`, `/android`: 두 앱 한 카드(두 앱 iOS(아이폰) 바로 설치 + 두 앱 Android(갤럭시) Gmail 신청)
- `/dockko/galaxy`, `/tent/galaxy`: android 주소로 넘기는 다른 이름
- 옛 철자 `/dokgo/`, `/dokgo/iphone/`, `/dokgo/android/`, `/dokgo/galaxy/`: `/dockko/…` 로 넘기는 작은 페이지(이미 보낸 링크용, 지우지 않는다)

홈(`/`) 순서: 앱 소개(`#apps`) → 앱 설치하기(`#install`, 독고·텐트 각각 한 카드) → 후원 → 연락처.
소개 페이지(`/krnavi/`, `/undertent/`) 순서: 소개 → 설치하기(`#install`, 그 앱 한 카드) → 문의·약관. 받기 버튼은 신청 성공 뒤 상자(`.tester-msg`) 안에만 나오며, 맨 위에는 그리로 내려가는 작은 링크만 둔다.
신청 스크립트는 `assets/tester-signup.js`, 꾸밈은 `assets/beta-install.css`, 기기 구분(아이폰/안드로이드/컴퓨터/카톡 안 브라우저)은 `assets/beta-install.js`.
이 브라우저에서 이미 신청한 적이 있으면(`localStorage` 해시 값의 앱 이름만 확인, 주소 없음) 화면을 열 때 이메일 칸 아래에 설치 상자를 바로 다시 보여 준다.
독고드라이브는 플레이 테스트 검토 중(`PENDING`)이며 `FILE_APPS` 에 있어 신청 성공 뒤 설치 파일 받기 버튼이 바로 나온다. 텐트아래 파일 받기는 12-28(항목 231)에 뺐다.
테스터에게 보이는 글에서 '그룹'은 구글 화면 단추 이름 ‘그룹 가입’에만 한 번 쓴다.

TestFlight 링크가 바뀌면 `assets/tester-signup.js` 의 `TESTFLIGHT_JOIN` 을 고친다.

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
