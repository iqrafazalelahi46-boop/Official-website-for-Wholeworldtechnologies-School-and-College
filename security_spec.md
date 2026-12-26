# Security Specification — Wholeworldtechnologies School and College

## 1. Data Invariants
1. **PII Isolation**: `admissionEnquiries` and `contactMessages` contain parent/student PII (`email`, `phone`, names). Visitors may `create` new records with `status == 'new'`, empty honeypot `website == ''`, and `createdAt == request.time`. Only verified admins (`isAdmin()`) may `get`, `list`, `update`, or `delete` them.
2. **Verified Admin Gate**: `isAdmin()` requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the bootstrapped admin email (`iqrafazalelahi46@gmail.com`) or existence of `/admins/{uid}`.
3. **Draft Protection**: `newsEvents` public `get` and `list` only return documents where `published == true`.
4. **Student Photo Consent**: `galleryItems` require `consentConfirmed == true` whenever `includesStudents == true`.
5. **Safe URL Validation**: Optional image/social URLs must begin with `https://` or `http://` (or `/src/assets/` for bundled assets) and respect strict length caps. No `javascript:` or `data:` URLs are permitted.
6. **Temporal & Schema Integrity**: Every create checks `hasAll` + `hasOnly`, string `.size()` bounds, and `createdAt == request.time`. Every update validates the full document via `isValid[Entity]`, enforces `affectedKeys().hasOnly(...)`, preserves `createdAt`, and updates `updatedAt == request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Enquiry PII scrape** (`list /admissionEnquiries` as unauthenticated user or non-admin signed-in user) -> DENIED.
2. **Contact PII read** (`get /contactMessages/{id}` as non-admin) -> DENIED.
3. **Status shortcut on create** (`create /admissionEnquiries` with `status: "contacted"`) -> DENIED.
4. **Bot honeypot fill** (`create /admissionEnquiries` with `website: "http://spam.example"`) -> DENIED.
5. **Shadow field injection** (`create /contactMessages` with extra `isAdmin: true`) -> DENIED.
6. **Timestamp spoofing** (`create /contactMessages` with client-supplied past `createdAt`) -> DENIED.
7. **Unverified admin spoof** (`request.auth.token.email == "iqrafazalelahi46@gmail.com"` with `email_verified: false`) -> DENIED.
8. **Self-promotion to admin** (`create /admins/{uid}` by signed-in non-admin) -> DENIED.
9. **Unpublished news leak** (`list /newsEvents` without `published == true` filter by public visitor) -> DENIED.
10. **Student photo without consent** (`create /galleryItems` by admin with `includesStudents: true, consentConfirmed: false`) -> DENIED.
11. **Oversized ID poisoning** (`get /faculty/<200-char-id>`) -> DENIED.
12. **URL scheme injection** (`create /galleryItems` with `url: "javascript:alert(1)"`) -> DENIED.
