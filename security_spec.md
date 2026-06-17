# Security Specification - Product Reviews

## 1. Data Invariants
- A review must have a valid `productId`.
- A review must have a `userId` matching the authenticated user.
- `rating` must be an integer between 1 and 5.
- `comment` must be a string with a reasonable length limit (e.g., 500 chars).
- `createdAt` must be the server timestamp.

## 2. The "Dirty Dozen" Payloads
1. **Unauthenticated Write**: Creating a review without being signed in.
2. **Identity Spoofing**: Creating a review where `userId` is different from `request.auth.uid`.
3. **Invalid Rating (Too High)**: `rating: 6`.
4. **Invalid Rating (Too Low)**: `rating: 0`.
5. **Resource Poisoning**: Extremely long comment string (e.g., 1MB).
6. **Resource Poisoning**: Extremely long `userName`.
7. **Malicious ID**: `productId` with malicious path characters.
8. **Shadow Field**: Adding an `isVerified: true` field to the review.
9. **Update Hijack**: Trying to update someone else's review (once allowed, if applicable).
10. **Immutability Breach**: Changing the `productId` on an existing review.
11. **Timestamp Forgery**: Providing a client-side `createdAt` timestamp.
12. **Blanket Query**: Querying all reviews without filtering by `productId` or `userId` (if the app logic expects isolation).

## 3. Test Runner (Mock)
(Note: Real tests would use the emulator, but this outlines the expectations)
- `it('rejects unauthenticated create', ...)`
- `it('rejects spoofed userId', ...)`
- `it('rejects invalid rating', ...)`
- `it('rejects oversized strings', ...)`
