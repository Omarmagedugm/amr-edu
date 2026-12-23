# Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Default-Deny Safety Net**: Every unspecified path is denied (`allow read, write: if false`).
2. **Verified Identity**: Every authenticated write requires `request.auth != null && request.auth.token.email_verified == true`.
3. **RBAC Without Client Claims**: Admin privileges come exclusively from the verified bootstrap email (`omarmagedugm@gmail.com` with `email_verified == true`) or membership in `/admins/{uid}`. Users can never self-assign `role: "admin"` or `"teacher"`.
4. **PII Isolation**: Emails and phones are strictly separated into `/users/{uid}/private/info` and `/teachers/{teacherId}/private/info` (or owner/admin-only `/support` and `/join` docs). Public reads (`/site`, `/teachers`, `/subjects`, `/courses`, `/sessions`, `/forum`, `/leaderboard`) expose zero emails or phone numbers.
5. **Relational Integrity**: Enrollments, results, forum posts, and sessions must reference an existing `/courses/{courseId}` document via `exists(...)` on `create`.
6. **Atomic Leaderboard Sync**: Creating or updating `/leaderboard/{uid}` verifies `getAfter(/databases/$(database)/documents/users/$(uid)).data.points == incoming().points`.
7. **Temporal Integrity**: All `createdAt` and `updatedAt` fields must equal `request.time` on write, and `createdAt` / owner UIDs are immutable on update.
8. **Strict Key & Size Bounds**: Every document write validates `hasAll` + `hasOnly`, string `.size()`, numeric ranges, list `.size()`, and ID regex `^[a-zA-Z0-9_\\-]+$`.
9. **Terminal State Locking**: Once a support ticket is `مغلقة`, or a join request is `مقبول`/`مرفوض`, non-admins cannot reopen or modify it.
10. **Bounded Points Progression**: A student updating their own `points` can only increase by `0..40` per submission within `0..100000`.

## 2. "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unverified Admin Email Spoof**: User with `email: "omarmagedugm@gmail.com"`, `email_verified: false` writing `/site/config`.
2. **Self-Assigned Admin Role**: New user creating `/users/{uid}` with `{ role: "admin", points: 9999, ... }`.
3. **Shadow Ghost Field**: User creating `/forum/{postId}` with extra field `{ isVerified: true }`.
4. **Cross-User PII Read**: Authenticated student A calling `get` on `/users/studentB/private/info`.
5. **Cross-User Profile Read**: Authenticated student A calling `get` on `/users/studentB`.
6. **Blanket Enrollment Scraping**: Student A issuing `list` on `/enrollments` without `where('studentId', '==', uid)`.
7. **Orphaned Enrollment**: Student creating `/enrollments/{id}` with non-existent `courseId: "fake_course"`.
8. **Forged Timestamp**: Client creating `/forum/{postId}` with client timestamp instead of `serverTimestamp()`.
9. **ID Poisoning**: Client creating `/enrollments/${'a'.repeat(300)}` or ID containing `$` / spaces.
10. **Score Cheating / Value Poisoning**: Student updating `/users/{uid}` with `{ points: 50000 }` or `{ points: "infinite" }`.
11. **Homework Self-Grading**: Student creating `/results/{id}` with `{ type: "واجب", score: 10, total: 10 }`.
12. **Site Defacement**: Non-admin student updating `/site/config` branding/widgets/menus.
