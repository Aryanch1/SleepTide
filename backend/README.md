# SleepTide backend (Java / Spring Boot)

Spring Boot 3.3.5 service for SleepTide. It serves one endpoint:

- `POST /api/coach` — body `{ "checklistDone": 3, "checklistTotal": 5, "bedtime": "10:30 PM", "recentQuality": 4, "hour": 21 }`, returns `{ "tip": "...", "source": "live" | "demo" }`.
- `GET /api/health` — `{ "status": "ok", "app": "sleeptide" }`.

With `GEMINI_API_KEY` set in the environment, tips come from Google Gemini
(`gemini-3.5-flash-lite`, OpenAI-compatible endpoint) and are labelled
`live`. Without a key — or if the live call fails — the service answers
with its rule-based demo coach and labels the result `demo`. The key is
server-side only and never appears in code or the app. Tips are general
wellness only, never medical advice.

## Run

```bash
export JAVA_HOME=/home/hatch/tools/jdk-17.0.21+9   # this VM
./mvnw test        # run the test suite
./mvnw spring-boot:run
GEMINI_API_KEY=<server-side only> ./mvnw spring-boot:run   # live mode
```

Build-verified only in this build: the service is compiled and tested
locally; the app calls it when a backend URL is configured and otherwise
uses its on-device demo coach, labelled DEMO.
