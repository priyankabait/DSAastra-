# DSASTRA Docker

Production stack is defined in the root `docker-compose.yml`.

## Services

| Service   | Port  | Description        |
|-----------|-------|--------------------|
| mongodb   | 27017 | MongoDB Atlas alt. |
| redis     | 6379  | Cache & leaderboard|
| backend   | 8000  | FastAPI API        |
| frontend  | 5173  | Nginx SPA          |
| nginx     | 80    | Reverse proxy      |

## Quick start

```bash
cp ../.env.example ../.env
docker compose -f ../docker-compose.yml up --build
```

## Environment

Set `JWT_SECRET_KEY`, `MONGODB_URL`, `REDIS_URL`, and Firebase credentials in `.env`.
