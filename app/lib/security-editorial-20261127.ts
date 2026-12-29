import type { SecurityArticleContent } from './application-security-content';

const newsPath = '/news/mycolorado-uploaded-document-incident-update';
const guidePath = '/blog/check-document-access-on-every-download';
const sources = [
  { label: 'Colorado: December 7 recovery update and incident FAQ', href: 'https://mycolorado.gov/' },
  { label: 'OWASP Insecure Direct Object Reference Prevention Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html' },
  { label: 'OWASP File Upload Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html' },
  { label: 'AWS: Download and upload objects with presigned URLs', href: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html' },
];

export const MYCOLORADO_NEWS: SecurityArticleContent = {
  publishedAt: '2026-11-28', modifiedAt: '2026-12-08', sourcesCheckedAt: '2026-12-08', kind: 'news',
  slug: 'mycolorado-uploaded-document-incident-update', href: newsPath,
  title: 'myColorado recovery: keep the app installed',
  label: 'Signal / U.S. incident update',
  description: 'Colorado’s current recovery advice distinguishes limited Digital ID access from unavailable features and warns against uninstalling the app.',
  summary: 'Colorado Digital ID works for existing users on the latest app, while account creation, Mobile Driver License and other wallet features remain unavailable. The current FAQ advises keeping the app installed because uninstalling removes previously provisioned mDL credentials. Incident notification letters remain prospective, not confirmed mailed.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'dates', title: 'What returned, and who can use it',
      paragraphs: ['The page dated December 7 tells existing users to update the app before signing in. It lists account updates, biometric login and other wallet items among unavailable features. Keep physical identity documents available; the Digital ID restoration does not reopen mDL functionality.'],
      sourceIds: [1],
    },
    {
      id: 'keep-installed', title: 'Updating and uninstalling are different actions',
      paragraphs: ['The current FAQ says not to delete or uninstall myColorado: doing so removes a previously provisioned Mobile Driver License credential from the device.'],
      sourceIds: [1],
    },
    {
      id: 'scope', title: 'The public update leaves the technical cause open',
      paragraphs: ['The state detected unusual activity on November 18 and estimates roughly 100,000 users’ uploaded-document data was involved. Its current FAQ gives no mailing date. The technical entry method and full recovery timing remain undisclosed. OfRoot’s file-access check below does not establish the incident’s cause.'],
      sourceIds: [1],
    },
    {
      id: 'engineering-reading', title: 'OfRoot’s reading: private files need a retrieval policy',
      paragraphs: ['An application may check who can upload a file and still need separate controls for previewing, downloading or sharing it. Review each retrieval path against the user’s current permissions and the document’s owner. OWASP’s guidance covers checks on referenced objects and controlled storage for uploaded files.', 'The companion guide turns that into a small test using synthetic documents and authorized test accounts. It also distinguishes application permissions from temporary storage links: AWS documents that a presigned S3 URL can be reused until its applicable expiration. Test the access policy your product actually promises.'],
      sourceIds: [2, 3, 4],
    },
  ],
  sourceNote: 'December 7 state update checked December 8. Partial service restoration does not establish complete incident recovery. OfRoot’s file-access review is separate analysis.',
  sources,
};

export const DOCUMENT_ACCESS_GUIDE: SecurityArticleContent = {
  "publishedAt": "2026-11-28",
  "modifiedAt": "2026-12-28",
  "sourcesCheckedAt": "2026-12-08",
  "kind": "guide",
  "slug": "check-document-access-on-every-download",
  "href": "/blog/check-document-access-on-every-download",
  "title": "Test private file access with two users and one PDF",
  "label": "Application security / Practical guide",
  "description": "Alice owns a private PDF. Bob works at the same company but has no permission to read it.",
  "summary": "Alice owns a private PDF. Bob works at the same company but has no permission to read it. Send the same download request as each user: Alice should receive the PDF, and Bob should receive a denial without private content or metadata. Then check previews and storage-link lifetimes separately.",
  "sections": [
    {
      "id": "alice-s-pdf-must-stay-private-from-bob",
      "title": "Alice’s PDF must stay private from Bob",
      "paragraphs": [],
      "markdown": "In this fictional test, Alice and Bob are ordinary users in the same company. Alice owns sample.pdf, stored as document doc-123. Sharing is disabled, so only Alice should read it. Both users and the PDF are synthetic; this is not a finding about myColorado or an OfRoot customer.\n\nSend the same GET /api/documents/doc-123/download request once with Alice’s test session and once with Bob’s. The outcomes below illustrate the broken behavior and the intended correction; they are not results from a real system.\n\n- Before: Alice receives 200 and the PDF. Bob also receives 200 and Alice’s PDF.\n- Fix: the server derives identity from the verified session and checks permission for doc-123 before streaming a file or creating a download URL.\n- After: Alice receives 200 and the PDF. Bob receives 403 with no file content, private filename or private metadata.\n- Inspect the response body as well as the status. A 403 that still contains the PDF has not fixed the leak."
    },
    {
      "id": "check-permission-for-the-document-not-just-the-session",
      "title": "Check permission for the document, not just the session",
      "paragraphs": [],
      "markdown": "“Signed in” and “allowed to read this file” are different decisions. Bob passes the sign-in check but fails the document rule. Looking up doc-123 only among documents the requester may read is one way to enforce that rule. A long, hard-to-guess identifier does not replace the check.\n\nUse your app’s actual sharing policy for the expected result. This example is owner-only; a product with approved collaborators must allow those readers while denying everyone else. If the product has separate organizations, add a cross-organization test too."
    },
    {
      "id": "a-protected-download-does-not-protect-every-preview",
      "title": "A protected download does not protect every preview",
      "paragraphs": [],
      "markdown": "Repeat the relevant permission check for the preview, thumbnail, mobile endpoint and export. They may reach a different handler or storage path. Test whether Bob can obtain file content or private metadata through each applicable route.\n\nOWASP’s upload guidance covers controlled storage and retrieval. A private upload form does not make a public bucket URL private. Keep the synthetic file’s policy consistent wherever it can leave storage."
    },
    {
      "id": "an-s3-presigned-url-is-a-bearer-link",
      "title": "An S3 presigned URL is a bearer link",
      "paragraphs": [],
      "markdown": "AWS describes presigned URLs as bearer tokens: someone who possesses a valid URL can use its granted operation, repeatedly until its applicable expiration. Signing credentials and storage policies can shorten that lifetime. Logging out of your application alone does not cancel an issued URL.\n\nIf the product promises immediate withdrawal of access, choose a delivery path that checks current permission for each new request. For example, an authenticated handler can check access and stream the private file without exposing a reusable storage URL. That can stop future requests after revocation; it cannot erase copies already downloaded."
    },
    {
      "id": "remove-access-then-repeat-the-same-request",
      "title": "Remove access, then repeat the same request",
      "paragraphs": [],
      "markdown": "For an app with sharing, grant Bob access to a synthetic file, confirm the allowed download, then remove the grant. Test the application endpoint and any previously issued link against the lifetime your product promises. A hidden button does not prove either one stopped working.\n\nKeep usable signed URLs and real documents out of shared reports. The useful evidence is which test identity could retrieve which synthetic file before and after the change. Colorado’s incident prompted this guide; its public update does not establish the technical cause."
    }
  ],
  "sources": [
    {
      "label": "Colorado: myColorado incident update and FAQ",
      "href": "https://mycolorado.gov/"
    },
    {
      "label": "OWASP Insecure Direct Object Reference Prevention Cheat Sheet",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html"
    },
    {
      "label": "OWASP File Upload Cheat Sheet",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
    },
    {
      "label": "AWS: Download and upload objects with presigned URLs",
      "href": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html"
    }
  ]
};
