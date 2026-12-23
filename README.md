# HospitalManagement — local prototype only

This is not a production medical application. It accepts no patient records,
uploads, credentials, or payments. The only successful route is GET /health.
Production mode refuses to start; local development binds to 127.0.0.1 only.

```sh
npm ci --ignore-scripts
npm test
npm start
```

Set PORT in the shell if needed. No dotenv files or provider credentials are
read. The application has no database or file upload integration at this stage.
Previously committed local configuration is removed from the current branch
without reading its contents. Removing it is **not** credential rotation or
Git history cleanup. The owner must review and revoke/rotate any previously
committed valid credentials in the relevant provider consoles and review
history remediation separately. Never reintroduce real credentials into source.

Before enabling medical workflows: authenticated identity, tenant/record
ownership, secure upload parsing, data retention/deletion, approved private
storage, encryption, audited production secrets, and independent healthcare
privacy/security review are required. No production deployment is authorized.
