# Security Spec: ScolerBites Database Protection

## 1. Data Invariants

1. **User Identity Isolation**: A student profile `/users/{userId}` can only be written by the authenticated user with matching `request.auth.uid`. No user can edit someone else's profile.
2. **Role Tamper Protection**: No user can modify their own `role` field on their profile to escalate from `student` to `admin`. The role can only be assigned during initial creation (if allowed) or via backend administrative intervention. If standard, users register as `student` and cannot switch.
3. **Wallet Balance Integrity**: No user can arbitrary increase or decrease their `walletBalance` field without registering/associating with valid transaction writes.
4. **StudyResource Ownership**: Only users registered as administrators (`exists(/databases/$(database)/documents/admins/$(request.auth.uid))`) can create, update, or delete records in `/resources/{resourceId}`. Students have Read-Only access.
5. **Rating Integrity**: Reviews under `/resources/{resourceId}/reviews/{reviewId}` are editable only by the authoring student (`userId == request.auth.uid`), and rating must be between 1 and 5.

---

## 2. The "Dirty Dozen" Payloads (Tamper Attempts)

Here are twelve distinct malicious payloads designed to tamper with identity, integrity, and pricing.

1. **Self-Escalation Attack**: Register profile with custom role.
   ```json
   { "uid": "victim_uid", "email": "hacker@test.com", "role": "admin", "walletBalance": 100 }
   ```
2. **Identity Theft Action**: Create or edit a profile with a mismatching UID.
   ```json
   { "uid": "victim_uid", "role": "student", "email": "victim@test.com" }
   ```
3. **Ghost Balance Update**: Directly increment `walletBalance` without backing transaction.
   ```json
   { "walletBalance": 99999 }
   ```
4. **Hacker Note Upload**: Student attempting to publish notes into general library.
   ```json
   { "title": "Hacked Course", "price": 0, "authorId": "hacker_uid" }
   ```
5. **Ransom Notes Manipulation**: Student editing an existing course price to Free.
   ```json
   { "price": 0 }
   ```
6. **Resource ID Poisoning**: Create notes with a long malicious ID path string.
   ```json
   { "id": "A_VERY_LONG_STRING_OVER_128_CHARS_FOR_DENIAL_OF_WALLET_ATTACK..." }
   ```
7. **Phantom Purchases Injection**: Artificially append items to purchased files list.
   ```json
   { "purchasedItems": ["course_free", "expensive_premium_resource_id"] }
   ```
8. **Negative Cost Review**: Spoofing a review rating with a negative number.
   ```json
   { "rating": -5, "comment": "Excellent book!" }
   ```
9. **Fake Author Reviews**: Reviewing a resource under a fake name/identities.
   ```json
   { "userId": "victim_uid", "userName": "Fake Student", "rating": 5, "comment": "Loved it!" }
   ```
10. **Malicious Purchase Insertion**: Student inserting a transactions record into an unrelated student's database path.
    ```json
    { "userId": "victim_uid", "resourceId": "notes_1", "price": -50 }
    ```
11. **Negative Price Notes**: Admin or attacker publishing notes with a negative price to trigger integer overflows.
    ```json
    { "title": "Free Ebook", "price": -100 }
    ```
12. **Future Cheat Updates**: Client sending notes with a future modified date to bypass chronological sorting.
    ```json
    { "updatedAt": "2100-01-01T00:00:00Z" }
    ```

---

## 3. Test Runner Definition

These scenarios represent standard security baselines that must return `PERMISSION_DENIED` during rule evaluation. We define them in our rules to protect our cloud infrastructure.
