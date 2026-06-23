# node-port-listen

Minimal **Express** server with a **literal** `app.listen(4000)`.

## Expected on deploy
**Port inference → `port=4000` via the source-code regex.** No `EXPOSE`, no
`docker-compose.yml`, no `.env`; the only signal is the literal `4000` in
`server.js`, which the source regex catches. Should deploy and serve on 4000.

## Run
```bash
npm install
npm start
```
