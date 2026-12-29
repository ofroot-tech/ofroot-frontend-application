import type { SecurityArticleContent } from './application-security-content';

export const PORTAL_EXPORT_GUIDE: SecurityArticleContent = {
  "kind": "guide",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "check-sensitive-fields-in-portal-exports",
  "href": "/blog/check-sensitive-fields-in-portal-exports",
  "title": "The portal hides a field. Does its export still return it?",
  "label": "Application security / Practical guide",
  "description": "Removing a column from the screen does not restrict the data an API sends or a worker writes into a CSV. Check the response and the file.",
  "summary": "Removing a column from the screen does not restrict the data an API sends or a worker writes into a CSV. Check the response and the file.",
  "sections": [
    {
      "id": "one-record-two-permissions",
      "title": "One record, two permissions",
      "paragraphs": [],
      "markdown": "This fictional test uses DEMO-17, with displayName, workEmail and internalNote set to DEMO-PRIVATE-17. Support-S may read the first two fields. Reviewer-R may read all three. Both may access the record itself. The chosen policy rejects an explicitly forbidden field with HTTP 403. These are expected outcomes, not an executed test."
    },
    {
      "id": "check-the-normal-exports-first",
      "title": "Check the normal exports first",
      "paragraphs": [],
      "markdown": "As Reviewer-R, require the three-column CSV containing DEMO-PRIVATE-17. As Support-S, require exactly the two permitted columns and their expected values. Inspect the API response too: internalNote must not reach Support-S’s browser and merely be hidden there.\n\nThese controls establish that the fixture exists and the exporter works. A blank CSV or broken exporter proves neither permission rule."
    },
    {
      "id": "request-the-forbidden-field",
      "title": "Request the forbidden field",
      "paragraphs": [],
      "markdown": "Using Support-S’s own session, explicitly request internalNote alongside the allowed fields. Require the policy’s permission denial, no returned CSV and no downloadable artifact. An asynchronous exporter must not queue a job for the denied request. A timeout or malformed request is inconclusive.\n\nThen try Support-S against Reviewer-R’s saved export using its job ID or application download link. That download must also be denied. Confirm Reviewer-R’s own fresh download still works."
    },
    {
      "id": "keep-the-requester-s-rules-in-the-worker",
      "title": "Keep the requester’s rules in the worker",
      "paragraphs": [],
      "markdown": "A worker’s broad database access must not decide which fields the user receives. Enforce that user’s permitted rows and fields on the server and authorize saved downloads. [OWASP’s property-level authorization guidance](https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/) and [authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) explain those boundaries.\n\nRecord each path’s result separately. This checks one record and two roles; it does not establish that every cached file or old link is protected."
    }
  ],
  "sources": [
    {
      "label": "Voya December 21 Form 8-K, Item 8.01",
      "href": "https://www.sec.gov/Archives/edgar/data/1535929/000153592926000202/voya-20261221.htm"
    },
    {
      "label": "OWASP’s property-level authorization guidance",
      "href": "https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/"
    },
    {
      "label": "authorization cheat sheet",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28"
};

export const VOYA_PORTAL_NEWS: SecurityArticleContent = {
  "kind": "news",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "voya-discloses-advisor-information-portal-incident",
  "href": "/news/voya-discloses-advisor-information-portal-incident",
  "title": "Voya reports portal data exposure despite uninterrupted operations",
  "label": "Signal / U.S. security disclosure",
  "description": "Voya’s December 21 filing says it identified unauthorized access to two online portals on October 29. Personal information of a significant number of financial advisors was obtained.",
  "summary": "Voya’s December 21 filing says it identified unauthorized access to two online portals on October 29. Personal information of a significant number of financial advisors was obtained. The filing reports uninterrupted operations and secure customer funds, but gives no exact affected-person total. Voya filing, Item 8.01",
  "sections": [
    {
      "id": "context",
      "title": "The details",
      "paragraphs": [],
      "markdown": "A separate VPro notice identifies October 26–27 access and involvement of names and Social Security numbers. The filing does not identify both portals or enumerate the fields exposed through each. Neither source explains the entry method. [VPro notice hosted by South Carolina](https://consumer.sc.gov/sites/consumer/files/Documents/License%20Lookup/Consumer%20Letter%20-%20Voya%20Financial%20Advisors%2C%20Inc..pdf)\n\nAffected individuals should use their own notice for scope and support instructions. Membership in a portal alone does not establish exposure.\n\nFor application teams, our [export guide](https://www.ofroot.technology/blog/check-sensitive-fields-in-portal-exports) checks whether a lower-privilege user can receive a hidden field through an API or saved file. It is a separate synthetic example, not a finding about Voya’s portals."
    }
  ],
  "sources": [
    {
      "label": "Voya filing, Item 8.01",
      "href": "https://www.sec.gov/Archives/edgar/data/1535929/000153592926000202/voya-20261221.htm"
    },
    {
      "label": "VPro notice hosted by South Carolina",
      "href": "https://consumer.sc.gov/sites/consumer/files/Documents/License%20Lookup/Consumer%20Letter%20-%20Voya%20Financial%20Advisors%2C%20Inc..pdf"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28",
  "sourceNote": "Sources checked December 28, 2026. This is a dated summary of the cited disclosures, not a live status report. The companion example is separate engineering analysis."
};
