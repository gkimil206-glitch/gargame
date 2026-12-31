# FireGame security

Vercel response headers restrict site embedding, plugin content, and camera, microphone and geolocation access. This partial CSP does not restrict scripts. Test browser and Android WebView after deploying.

Revoke any exposed GitHub token. Do not put admin credentials or service-account JSON in this repository.

Before releasing Friends, review Firebase Realtime Database rules in the emulator. Keep root access denied by default; check unauthenticated access, cross-account writes, and nonmembers reading party chat. Anonymous Authentication identifies a session; it does not grant admin access. Never publish unrestricted rules to troubleshoot sign-in.

Browser-local coins, rank and progress are not trusted for competitive play.

Leaderboard: values are written by the client, and the rules only cap ranges and let each player write their own entry. They cannot be made cheat-proof without a trusted server. Do not give real rewards for leaderboard places.
