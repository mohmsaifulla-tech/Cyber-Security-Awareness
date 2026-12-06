# Cyber-Security-Awareness
🛡️ Cyber Security Awareness Platform — An AI-powered platform designed to detect and explain phishing messages, digital arrest scams, malicious applications, suspicious URLs, and other common online scams, helping users recognize cyber threats and stay safe online.

## MongoDB setup

Copy `backend/.env.example` to `backend/.env` and set
`MONGO_INITDB_ROOT_USERNAME` and `MONGO_INITDB_ROOT_PASSWORD`. Never commit
real credentials. MongoDB is reachable only inside the Docker Compose network;
it is not published to a host port.

The backend stores temporary anonymous scan history for 30 days. Uploaded PDF
and APK files are deleted after scanning and are not stored in MongoDB.
