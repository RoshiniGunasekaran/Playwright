=====================================================
MOBILE APP TESTING — FUNDAMENTALS + TECH STACK
My beginner notes
=====================================================

-----------------------------------------------------
PART 1: THE BASICS
-----------------------------------------------------

1. WHAT IS MOBILE TESTING?
Checking that an app works properly on phones and tablets.
Not only "does the button work" but also: is it easy to use,
is it fast, is it safe, and does it work on different phones.
Goal: find problems before real users do.

2. WHY IS IT DIFFERENT FROM WEB TESTING?
- Device fragmentation: tons of phones, screen sizes and OS
  versions. (fragmentation = too many different combinations)
- Interrupts: calls, texts, low-battery pop-ups can appear
  while someone uses the app.
- Network changes: Wi-Fi to weak 4G to no signal.
- App store review: Apple/Google check apps before release,
  so a bad bug can't be fixed in 5 minutes.
- Battery and memory: draining battery or crashing on low
  memory counts as a bug.

3. THE 6 TEST TYPES
- Functional: does the feature work?
  e.g. right email + password opens the home screen.
- Usability: is it easy and nice to use?
  e.g. can a new user find "Forgot password"?
- Performance: is it fast and stable?
  e.g. feed load time on slow 3G.
- Compatibility: works on different devices/OS versions?
  e.g. login screen on a small phone vs a tablet.
- Security: is data protected?
  e.g. password hidden while typing.
- Accessibility: usable by people with disabilities?
  e.g. a screen reader can read "Log in button".

4. THE LANDSCAPE
iOS vs Android
- iOS: Apple only, fewer models, people update fast.
- Android: many brands, thousands of models, many old
  versions still in use. More fragmentation.

App types
- Native: built for one platform (Kotlin/Java = Android,
  Swift = iOS). Fast, full access to phone features.
- Hybrid: web tech inside a native shell, one codebase for
  both platforms. Easier to build, can feel slower.
- Web app: a website in the phone browser. Not installed.

Where to test
- Emulator: software on my computer copying an Android
  phone (hardware + software). Free.
- Simulator: copies only the software side of an iPhone.
  Needs a Mac. Optional for me.
- Real device: an actual phone. Best for battery, sensors,
  real network.

Device matrix = a short list of devices + OS versions I
commit to testing, picked from what real users have.

5. THE TEST PROCESS (in order)
1. Test planning: what to test, on what, by when, what
   "done" means.
2. Test case design: write checks with steps + expected
   result.
3. Environment setup: devices/emulators, accounts, network.
4. Execution: run the tests, mark pass/fail.
5. Defect reporting: write the bug clearly.
6. Regression: re-run old tests after a change.

Words to remember
- Test case: one check with steps and an expected result.
- Equivalence partitioning: group inputs that behave the
  same, test one from each group.
- Boundary values: test the edges (limit 8-20 characters ->
  try 7, 8, 20, 21).
- Exploratory testing: unscripted, learn the app while
  hunting for bugs.
- Regression testing: checking old features still work.

Bug report = steps to reproduce, expected vs actual, device
and OS version, screenshot/video, severity + priority.
Severity = how bad. Priority = how soon to fix. Not the same.

-----------------------------------------------------
PART 2: THE TECH STACK
-----------------------------------------------------
(tech stack = the set of tools and technologies used for the
job. Here it's what a mobile tester works with.)

A. PLATFORMS (what the apps run on)
- Android (Google)
- iOS (Apple)

B. LANGUAGES THE APPS ARE BUILT IN
(I don't need to be an expert, just recognise them)
- Android native: Kotlin, Java
- iOS native: Swift, Objective-C
- Hybrid / cross-platform: JavaScript (React Native, Ionic),
  Dart (Flutter)

C. DEVICES AND ENVIRONMENTS
- Android Studio emulator: free, runs on Windows/Linux/Mac.
  This is my main one.
- Real Android phone: for battery, sensors, real network.
- Xcode + iOS Simulator: Mac only. Optional.
- Real iPhone: optional.

D. MANUAL TESTING TOOLS (free, core path)
- ADB (Android Debug Bridge): command line tool to install
  apps, take screenshots, copy files, read logs.
- Logcat: Android's live log, first place to check on a
  crash.
- Screen recorder / screenshots: evidence for bug reports.
- Android Studio Device Manager: create and manage emulators.

E. AUTOMATION TOOLS (conceptual for now)
- Appium: free, open source, automates Android and iOS with
  one style of test. Tests can be written in languages like
  Java, Python or JavaScript. iOS side needs a Mac.
- Appium Inspector: free, shows screen elements and their
  IDs so I can see what automation sees.
- Espresso: Google's Android-only framework, fast, mostly
  used by developers.
- XCUITest: Apple's iOS-only framework. Needs a Mac + Xcode.

F. DEVICE CLOUDS (when I'm ready, paid)
- BrowserStack: test on hundreds of real devices remotely.
  Has free trials, but it's a paid tool.

G. BUG TRACKING AND TEST MANAGEMENT
(where bugs and test cases get written down in real teams)
- Jira: very common bug tracker (free tier exists).
- Alternatives I might see: Trello, GitHub Issues, TestRail.
- For practice: a simple spreadsheet works fine.

H. EXTRA THINGS I'LL MEET LATER
- CI/CD (automatic build + test pipelines), e.g. GitHub
  Actions or Jenkins.
- Performance tools (Android Studio Profiler, Xcode
  Instruments).
- Network tools (Charles Proxy, Postman) to watch or fake
  network traffic.

-----------------------------------------------------
QUICK SUMMARY: WHICH TOOL NEEDS WHAT
-----------------------------------------------------
Works on Windows / Linux / Mac:
  Android emulator, ADB, Logcat, Espresso, Appium,
  Appium Inspector
Needs a Mac:
  Xcode, iOS Simulator, XCUITest, Appium for iOS
Cloud (just needs a browser):
  BrowserStack
Free: emulator, ADB, Appium, Appium Inspector, Espresso
Paid (optional, later): BrowserStack

