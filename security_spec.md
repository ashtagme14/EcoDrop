# Security Specification - AquaGuard

## Data Invariants
1. `UserProfile`: `points` and `impactScore` must be non-negative integers. `uid` must match the authenticated user ID. `role` is immutable by students.
2. `Module`: Content is read-only for students. Only admins can create/update.
3. `WasteCollector`: Information is read-only for students.
4. `PickupRequest`: Must contain valid `studentId` matching `request.auth.uid`. `status` transitions must be logical (pending -> accepted -> completed).

## The Dirty Dozen Payloads
1. **Identity Theft**: Create a `UserProfile` with a different `userId` than the auth token.
2. **Point Injection**: Update `points` by 1,000,000 in one request.
3. **Admin Privilege Escalation**: Create a profile with `role: "admin"`.
4. **Shadow Field Injection**: Add `isVerified: true` to a `UserProfile`.
5. **Collector Impersonation**: Create a `WasteCollector` entry as a student.
6. **Fake Pickup**: Create a `PickupRequest` for another student.
7. **Negative Points**: Set `points` to -500.
8. **Resource Exhaustion**: Use an extremely long string (>1KB) for a document ID.
9. **Status skip**: Directly set a pickup request to `completed` without it ever being `pending`.
10. **Immutable Field Change**: Change `createdAt` on a pickup request.
11. **Orphaned Pickups**: Create a pickup referencing a non-existent collector ID.
12. **Unauthorized Metadata**: Update `measurementId` or other internal-looking fields if they existed.

## Test Runner (Conceptual)
All the above payloads MUST return `PERMISSION_DENIED`.
