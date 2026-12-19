# jdockko-robot.github.io

JD 앱 소개 홈페이지(GitHub Pages). main 에 머지하면 바로 공개된다.

## 베타 설치 짧은 주소

아이폰은 초대 코드 없는 TestFlight 공개 링크로 바로 넘기고, 갤럭시는 '갤럭시용 받기'와 설치 3단계, 컴퓨터는 둘 다 보여 준다.

| 앱 | 짧은 주소 | 아이폰이 넘어가는 곳 |
|---|---|---|
| 독고 드라이브 | https://jdockko-robot.github.io/dockko | https://testflight.apple.com/join/8meCASGn |
| 텐트아래 | https://jdockko-robot.github.io/tent | https://testflight.apple.com/join/KkTCuxxK |

옛 주소 `/dokgo` 는 이미 보낸 링크가 있어 `/dockko` 로 넘기기만 한다(`dokgo/index.html`, 지우지 않는다).

TestFlight 링크가 바뀌면 `dockko/index.html`, `tent/index.html` 의 `location.replace` 와 버튼 두 곳, 그리고
`assets/qr-testflight-*.svg`(QR 다시 만들기), 홈·소개 페이지의 설치 버튼(`#install` 묶음)을 같이 고친다.

설치 묶음 꾸밈은 `assets/beta-install.css`, 기기 구분(아이폰/안드로이드/컴퓨터/카톡 안 브라우저)은 `assets/beta-install.js`.

## 갤럭시 설치 파일 바꾸기

설치 파일(APK)은 git 에 넣지 않고 이 저장소의 GitHub Release `android` 에 고정된 이름으로 올린다. 받기 주소는 늘 같다.

- https://github.com/jdockko-robot/jdockko-robot.github.io/releases/download/android/krnavi-android.apk
- https://github.com/jdockko-robot/jdockko-robot.github.io/releases/download/android/undertent-android.apk

1. 각 앱의 `android/` 에서 업로드 키로 서명한 release APK 를 만든다. versionCode 는 지난번보다 커야 덮어 설치된다.
   `./gradlew assembleRelease -I arm64.init.gradle -PversionCode=<번호> -PversionName=<버전>`
   (폰용만 담아 용량을 줄이는 `arm64.init.gradle`:
   `allprojects { plugins.withId('com.android.application') { extensions.getByName('android').defaultConfig.ndk { abiFilters 'arm64-v8a' } } }`)
2. 공개 전에 본다: `apksigner verify --print-certs`(업로드 키 지문이 지난번과 같은지), `aapt2 dump badging`(debuggable 없음, 버전), 서버 비밀이 안 들었는지.
3. 같은 이름으로 덮어 올린다.
   `gh release upload android krnavi-android.apk --clobber -R jdockko-robot/jdockko-robot.github.io`
4. `assets/android-apps.js` 의 버전·용량을 고쳐 main 에 머지한다.

Play 스토어에 나오면 버튼 주소를 스토어로 바꾼다. 서명이 달라서 여기서 받은 앱은 지우고 다시 설치해야 할 수 있다.

## 단톡방·카톡에 붙이는 안내 문구

독고 드라이브:

```
🚗 독고 드라이브 베타 (초대 코드 필요 없어요)

[아이폰]
① App Store에서 'TestFlight' 앱 받기
② 아이폰에서 아래 링크 누르기 → '테스트 수락'
   https://jdockko-robot.github.io/dockko
③ '설치' 누르면 끝!
※ 카톡에서 안 넘어가면 오른쪽 아래 메뉴 → 'Safari로 열기'

[갤럭시]
① 같은 링크 열기 → '갤럭시용 받기' (카톡이면 '인터넷 앱으로 열기' 먼저)
② 경고가 뜨면 '이 출처 허용' 켜기
③ '설치' 누르면 끝!
```

텐트아래:

```
⛺ 텐트아래 베타 (초대 코드 필요 없어요)

[아이폰]
① App Store에서 'TestFlight' 앱 받기
② 아이폰에서 아래 링크 누르기 → '테스트 수락'
   https://jdockko-robot.github.io/tent
③ '설치' 누르면 끝!
※ 카톡에서 안 넘어가면 오른쪽 아래 메뉴 → 'Safari로 열기'

[갤럭시]
① 같은 링크 열기 → '갤럭시용 받기' (카톡이면 '인터넷 앱으로 열기' 먼저)
② 경고가 뜨면 '이 출처 허용' 켜기
③ '설치' 누르면 끝!
```

자세한 그림 설명: https://jdockko-robot.github.io/#install
