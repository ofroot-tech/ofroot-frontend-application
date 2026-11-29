import type { SecurityArticleContent } from './application-security-content';

const newsPath = '/news/mycolorado-uploaded-document-incident-update';
const guidePath = '/blog/check-document-access-on-every-download';
const sources = [
  { label: 'Colorado: myColorado incident update and FAQ', href: 'https://mycolorado.gov/' },
  { label: 'OWASP Insecure Direct Object Reference Prevention Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html' },
  { label: 'OWASP File Upload Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html' },
  { label: 'AWS: Download and upload objects with presigned URLs', href: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html' },
];

export const MYCOLORADO_NEWS: SecurityArticleContent = {
  publishedAt: '2026-11-28', sourcesCheckedAt: '2026-11-28', kind: 'news',
  slug: 'mycolorado-uploaded-document-incident-update', href: newsPath,
  title: 'myColorado notices now expected to begin November 30',
  label: 'Signal / U.S. incident update',
  description: 'What Colorado’s November 28 update confirms about document access, notifications and restoration.',
  summary: 'Colorado now expects individual myColorado incident notices to begin November 30. Its November 28 update estimates roughly 100,000 users’ data was involved. Access primarily affected uploaded PDFs and photographs, including passports, vehicle registrations and insurance cards. The state says payment information was not involved. The app remains offline.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'documents', title: 'What Colorado says was accessed',
      paragraphs: [
        'Colorado’s November 28 update estimates roughly 100,000 users’ data was involved in the myColorado incident. Access primarily affected uploaded PDFs and photographs, including passports, vehicle registrations and insurance cards. The state says payment information was not involved.',
        'The count remains an estimate while staff match documents to users. Individual notices are expected to identify each person’s files; the public count is not a substitute for that notice.',
      ],
      sourceIds: [1],
    },
    {
      id: 'next-dates', title: 'Notices are expected November 30; the app remains offline',
      paragraphs: [
        'The state detected unusual activity late on November 18 and now expects notices to begin November 30. That is a notification plan, not confirmation that notices have been delivered. The app remains offline with no announced restoration date.',
        'Outside penetration testing is part of the state’s work before restoration. The update does not say those tests passed. It also does not disclose the technical entry method or establish a particular file-permission flaw.',
      ],
      sourceIds: [1],
    },
    {
      id: 'file-access', title: 'The application question: who can retrieve one private file?',
      paragraphs: [
        'Separate from this incident’s unknown cause, a useful app check compares the owner’s download with the same request from a user who lacks access. Test the actual file response and private metadata, not just whether a download button is visible. Preview and export paths need their own checks.',
        'The companion guide uses two fictional users and one PDF to show the expected results. It also explains why an issued S3 presigned URL may keep working after an application session ends. These are general engineering checks, not findings about myColorado’s architecture.',
      ],
      sourceIds: [2, 3, 4],
    },
  ],
  sourceNote: 'State update checked November 28. Notification plans may change; OfRoot’s file-access review is separate analysis.',
  sources,
};

export const DOCUMENT_ACCESS_GUIDE: SecurityArticleContent = {
  publishedAt: '2026-11-28', sourcesCheckedAt: '2026-11-28', kind: 'guide',
  slug: 'check-document-access-on-every-download', href: guidePath,
  title: 'Test private file access with two users and one PDF',
  label: 'Application security / Practical guide',
  description: 'Use Alice, Bob and one synthetic PDF to test file permissions, previews and what an issued storage link can still do.',
  summary: 'Alice owns a private PDF. Bob works at the same company but has no permission to read it. Send the same download request as each user: Alice should receive the PDF, and Bob should receive a denial without private content or metadata. Then check previews and storage-link lifetimes separately.',
  sections: [
    {
      id: 'worked-example', title: 'Worked example: Alice’s PDF must stay private from Bob',
      paragraphs: [
        'In this fictional test, Alice and Bob are ordinary users in the same company. Alice owns sample.pdf, stored as document doc-123. Sharing is disabled, so only Alice should read it. Both users and the PDF are synthetic; this is not a finding about myColorado or an OfRoot customer.',
        'Send the same GET /api/documents/doc-123/download request once with Alice’s test session and once with Bob’s. The outcomes below illustrate the broken behavior and the intended correction; they are not results from a real system.',
      ],
      points: [
        'Before: Alice receives 200 and the PDF. Bob also receives 200 and Alice’s PDF.',
        'Fix: the server derives identity from the verified session and checks permission for doc-123 before streaming a file or creating a download URL.',
        'After: Alice receives 200 and the PDF. Bob receives 403 with no file content, private filename or private metadata.',
        'Inspect the response body as well as the status. A 403 that still contains the PDF has not fixed the leak.',
      ],
      sourceIds: [2],
    },
    {
      id: 'server-check', title: 'Check permission for the document, not just the session',
      paragraphs: [
        '“Signed in” and “allowed to read this file” are different decisions. Bob passes the sign-in check but fails the document rule. Looking up doc-123 only among documents the requester may read is one way to enforce that rule. A long, hard-to-guess identifier does not replace the check.',
        'Use your app’s actual sharing policy for the expected result. This example is owner-only; a product with approved collaborators must allow those readers while denying everyone else. If the product has separate organizations, add a cross-organization test too.',
      ],
      sourceIds: [2],
    },
    {
      id: 'other-paths', title: 'A protected download does not protect every preview',
      paragraphs: [
        'Repeat the relevant permission check for the preview, thumbnail, mobile endpoint and export. They may reach a different handler or storage path. Test whether Bob can obtain file content or private metadata through each applicable route.',
        'OWASP’s upload guidance covers controlled storage and retrieval. A private upload form does not make a public bucket URL private. Keep the synthetic file’s policy consistent wherever it can leave storage.',
      ],
      sourceIds: [3],
    },
    {
      id: 'storage-links', title: 'An S3 presigned URL is a bearer link',
      paragraphs: [
        'AWS describes presigned URLs as bearer tokens: someone who possesses a valid URL can use its granted operation, repeatedly until its applicable expiration. Signing credentials and storage policies can shorten that lifetime. Logging out of your application alone does not cancel an issued URL.',
        'If the product promises immediate withdrawal of access, choose a delivery path that checks current permission for each new request. For example, an authenticated handler can check access and stream the private file without exposing a reusable storage URL. That can stop future requests after revocation; it cannot erase copies already downloaded.',
      ],
      sourceIds: [4],
    },
    {
      id: 'permission-change', title: 'Remove access, then repeat the same request',
      paragraphs: [
        'For an app with sharing, grant Bob access to a synthetic file, confirm the allowed download, then remove the grant. Test the application endpoint and any previously issued link against the lifetime your product promises. A hidden button does not prove either one stopped working.',
        'Keep usable signed URLs and real documents out of shared reports. The useful evidence is which test identity could retrieve which synthetic file before and after the change. Colorado’s incident prompted this guide; its public update does not establish the technical cause.',
      ],
      sourceIds: [1],
    },
  ],
  sources,
};
