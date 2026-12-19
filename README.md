# jdockko-robot.github.io

JD 앱 소개 홈페이지(GitHub Pages). main 에 머지하면 바로 공개된다.

## 베타 설치 짧은 주소

어느 기기에서 열든 '아이폰용 받기'와 '안드로이드용 받기'를 함께 보여 준다(지금 기기 것이 위). 자동으로 넘기지 않는다.

| 한쪽에만 보낼 때 | 독고 드라이브 | 텐트아래 |
|---|---|---|
| 안드로이드용 (받기 + 설치 3단계, TestFlight 로 안 넘어감) | https://jdockko-robot.github.io/dockko/android | https://jdockko-robot.github.io/tent/android |
| 아이폰용 (바로 TestFlight) | https://jdockko-robot.github.io/dockko/iphone | https://jdockko-robot.github.io/tent/iphone |

`/dockko/galaxy`, `/tent/galaxy` 는 android 주소로 넘기는 다른 이름이다. 홈(`/`)과 소개 페이지도 두 버튼을 늘 나란히 보여 준다.

| 앱 | 짧은 주소 | 아이폰용 받기가 여는 곳 |
|---|---|---|
| 독고 드라이브 | https://jdockko-robot.github.io/dockko | https://testflight.apple.com/join/8meCASGn |
| 텐트아래 | https://jdockko-robot.github.io/tent | https://testflight.apple.com/join/KkTCuxxK |

옛 주소 `/dokgo` 는 이미 보낸 링크가 있어 `/dockko` 로 넘기기만 한다(`dokgo/index.html`, 지우지 않는다).

TestFlight 링크가 바뀌면 `dockko/index.html`, `tent/index.html` 의 버튼, `dockko/iphone/index.html`, `tent/iphone/index.html` 의 주소 세 곳씩, 그리고
`assets/qr-testflight-*.svg`(QR 다시 만들기), 홈·소개 페이지의 설치 버튼(`#install` 묶음)을 같이 고친다.

설치 묶음 꾸밈은 `assets/beta-install.css`, 기기 구분(아이폰/안드로이드/컴퓨터/카톡 안 브라우저)은 `assets/beta-install.js`.

## 안드로이드 설치 파일 바꾸기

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
   https://jdockko-robot.github.io/dockko/iphone
③ '설치' 누르면 끝!
※ 카톡에서 안 넘어가면 오른쪽 아래 메뉴 → 'Safari로 열기'

[안드로이드 (갤럭시 등)]
① 아래 링크 열기 → '안드로이드용 받기' (카톡이면 '인터넷 앱으로 열기' 먼저)
   https://jdockko-robot.github.io/dockko/android
② 경고가 뜨면 '이 출처 허용' 켜기
③ '설치' 누르면 끝!
```

텐트아래:

```
⛺ 텐트아래 베타 (초대 코드 필요 없어요)

[아이폰]
① App Store에서 'TestFlight' 앱 받기
② 아이폰에서 아래 링크 누르기 → '테스트 수락'
   https://jdockko-robot.github.io/tent/iphone
③ '설치' 누르면 끝!
※ 카톡에서 안 넘어가면 오른쪽 아래 메뉴 → 'Safari로 열기'

[안드로이드 (갤럭시 등)]
① 아래 링크 열기 → '안드로이드용 받기' (카톡이면 '인터넷 앱으로 열기' 먼저)
   https://jdockko-robot.github.io/tent/android
② 경고가 뜨면 '이 출처 허용' 켜기
③ '설치' 누르면 끝!
```

자세한 그림 설명: https://jdockko-robot.github.io/#install
