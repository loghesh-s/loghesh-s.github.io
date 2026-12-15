/**
 * ALL of the website's text lives in this one file.
 *
 * To update the site: edit the text below, save, and commit.
 * GitHub rebuilds and republishes the site automatically in about a minute.
 * (You can even edit this file directly on github.com: open it, click the pencil icon, commit.)
 *
 * Keep everything true and checkable: it should match the resume.
 */

/* ------------------------------------------------------------------ */
/* Who you are                                                         */
/* ------------------------------------------------------------------ */

export const person = {
  name: 'Loghesh S',
  role: 'Technical Support & Implementation Engineer',
  intro:
    'I work where a customer’s systems meet an enterprise SaaS platform: the API call, the integration script, the storage connector, the sign-in. When one breaks, I find out why. When a new one is needed, I set it up.',
  location: 'Chennai, India',
  availability: 'Based in Chennai. Open to roles in Chennai, Bangalore, Hyderabad or remote (India).',

  email: 'logheshyasotha@gmail.com',
  phone: '+91 99414 05151',
  /** Set to false to hide the phone number everywhere on the site. */
  showPhone: false,
  linkedin: 'https://linkedin.com/in/loghesh-s-yasotha',
  github: 'https://github.com/loghesh-s',

  /**
   * Portrait shown in the About section. The files live in /public in two sizes
   * (loghesh-360 and loghesh-720, as .webp and .jpg). Leave empty to show no photo.
   */
  photo: '/loghesh-720.jpg',
  /**
   * Optional resume download: put the PDF in /public (for example Loghesh_S_Resume.pdf)
   * and write its path here, like '/Loghesh_S_Resume.pdf'. Leave empty to hide the button.
   */
  resume: '',
};

/** Shown in Google results and in link previews (LinkedIn, WhatsApp, Slack). */
export const seo = {
  title: 'Loghesh S | Technical Support & Implementation Engineer',
  description:
    'Technical Support & Implementation Engineer in Chennai with 3+ years in IT support, including 2.5+ years of L2 support for an enterprise cloud SaaS platform: REST APIs, integrations, SSO (SAML), AWS S3 and Azure Blob connectors, incident management and RCA.',
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const facts = [
  { value: '3+', label: 'years in IT support' },
  { value: '2.5+', label: 'years of L2 support for an enterprise cloud SaaS platform' },
  { value: '250–500', label: 'tickets a month, more during platform outages' },
];

/**
 * The systems drawn in the hero diagram. `case` links each one to a write-up
 * in the "How I troubleshoot" section (the id of an entry in `cases` below).
 */
export const systemMap = {
  center: ['Enterprise', 'cloud SaaS', 'platform'],
  inbound: [
    { label: 'Integration scripts', case: 'scripts' },
    { label: 'JDBC databases', case: 'scripts' },
    { label: 'AWS S3', case: 'storage' },
    { label: 'Azure Blob', case: 'storage' },
  ],
  outbound: [
    { label: 'REST API clients', case: 'api' },
    { label: 'SSO (SAML) IdP', case: 'sso' },
    { label: 'Power BI', case: 'powerbi' },
  ],
  caption: 'The systems I support around the platform. Select one to read how I troubleshoot it.',
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  statement:
    'I began on wireless networks. Today I support the enterprise customers of a cloud planning platform, where most problems live between two systems.',
  paragraphs: [
    'Since February 2024 I have been an L2 engineer at Foundever, working as part of a client’s own support team and serving the enterprise customers of its cloud planning platform directly.',
    'My work covers REST API and data integration failures, integration scripts (certificates, JDBC, proxy settings), AWS S3 and Azure Blob connectors, SSO (SAML) sign-in and user access, and application performance. I also do implementation work: setting up new integrations and SSO configurations, and walking customers through features and configuration on calls.',
    'I handle 250–500 tickets a month, including P1/P2 incidents, and I close the loop with root cause analysis, KB articles and SOPs, and by training new joiners. Before SaaS, I supported HPE Aruba wireless networks at Movate.',
  ],
  details: [
    { term: 'Based in', value: 'Chennai, India' },
    { term: 'Looking for', value: 'Technical Support Engineer and Implementation Engineer roles' },
    { term: 'Open to', value: 'Chennai, Bangalore, Hyderabad or remote (India)' },
    { term: 'Languages', value: 'English (full professional proficiency), Tamil (native)' },
  ],
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skills = {
  lead: 'Grouped from the customer conversation down to the network.',
  groups: [
    {
      name: 'Support & incident management',
      usedAt: 'Foundever, Movate',
      items: [
        'L2 technical support',
        'Application & production support',
        'Incident management',
        'P1/P2 incidents',
        'Root cause analysis (RCA)',
        'Problem management',
        'SLA management',
        'Ticket triage',
        'Escalation management',
        'KB articles & SOPs',
        'Customer communication',
      ],
    },
    {
      name: 'Implementation',
      usedAt: 'Foundever',
      items: [
        'Integration setup',
        'SSO (SAML) configuration',
        'Product & workspace configuration',
        'User access & role setup',
        'Customer walkthroughs & onboarding support',
      ],
    },
    {
      name: 'APIs & integrations',
      usedAt: 'Foundever',
      items: [
        'REST APIs',
        'JSON',
        'Postman',
        'Command-line integration scripts',
        'JDBC',
        'Data imports & exports',
      ],
    },
    {
      name: 'Cloud & data',
      usedAt: 'Foundever',
      items: ['AWS S3', 'Azure Blob Storage', 'Cloud storage connectors', 'SQL (data validation)'],
    },
    {
      name: 'Identity & security',
      usedAt: 'Foundever',
      items: [
        'SSO',
        'SAML',
        'User access & role management',
        'Certificate-based authentication',
        'SSL/TLS',
        'Proxy & firewall settings',
      ],
    },
    {
      name: 'Monitoring & ITSM tools',
      usedAt: 'Foundever',
      items: ['ServiceNow', 'Jira', 'Confluence', 'Grafana (dashboards & alerts)', 'Postman', 'VS Code'],
    },
    {
      name: 'Networking',
      usedAt: 'Movate (HPE Aruba)',
      items: [
        'OSI model',
        'Routing & switching',
        'VLANs',
        'DHCP',
        'VPN',
        'HTTP/HTTPS',
        'Aruba wireless (access points, SSIDs)',
      ],
    },
    {
      name: 'Programming & scripting',
      usedAt: '',
      items: ['Python', 'Java (basics, API scripting)', 'SQL'],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Experience  (dates as 'YYYY-MM'; end: null means "Present")          */
/* ------------------------------------------------------------------ */

export const experience = [
  {
    company: 'Foundever',
    legalName: 'Sitel India Pvt. Ltd.',
    title: 'Technical Support Professional – Level 2',
    client: 'Anaplan (enterprise cloud planning platform)',
    start: '2024-02',
    end: null,
    summary:
      'L2 support and implementation work for the client’s enterprise customers, as part of the client’s own support team.',
    /** Responsibilities, grouped by the kind of work. `area` sets the group heading. */
    points: [
      { area: 'Integrations', text: 'Set up new customer integrations: command-line integration scripts, REST API calls and cloud storage connections to AWS S3 and Azure Blob Storage, testing requests in Postman.' },
      { area: 'Integrations', text: 'Troubleshoot REST API and data integration failures across imports and exports, JDBC connections, certificate-based authentication and proxy settings.' },
      { area: 'Integrations', text: 'Fixed authentication failures in a Power BI integration; handled SSO setup and cloud storage incidents.' },
      { area: 'Sign-in & access', text: 'Help customers set up and change SSO (SAML) configurations, and resolve login, user role, access and workspace administration requests.' },
      { area: 'Incidents & SLAs', text: 'Handle 250–500 tickets a month in ServiceNow, peaking during platform outages: prioritise by severity to meet SLAs, manage P1/P2 incidents and escalate product defects to engineering through Jira.' },
      { area: 'Incidents & SLAs', text: 'Monitor platform health with Grafana dashboards and alerts, and validate data with SQL queries.' },
      { area: 'Product & performance', text: 'Diagnose application errors and performance issues (formulas, modules, lists, slow models, workspace size limits) and walk customers through features and configuration on calls.' },
      { area: 'Knowledge', text: 'Find root causes of recurring issues, document RCA findings, write KB articles and SOPs, and train new joiners.' },
    ],
  },
  {
    company: 'Movate',
    legalName: '',
    title: 'Technical Support Engineer',
    client: 'HPE Aruba',
    start: '2023-09',
    end: '2024-02',
    summary: 'L1/L2 support for enterprise wireless networking.',
    points: [
      { area: 'Wireless support', text: 'Provided L1/L2 support for Aruba wireless networks by phone, chat and email, resolving connectivity, performance and device configuration issues.' },
      { area: 'Network troubleshooting', text: 'Troubleshot access points, SSIDs, VLANs and network switches; documented incidents and escalated complex cases.' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* How I troubleshoot  (approach write-ups, not specific customers)     */
/* ------------------------------------------------------------------ */

export const casesIntro =
  'Seven kinds of problems I handle, and how I work them from the first error to the fix. They describe my approach, not specific customers.';

/**
 * Each write-up has a `trace`: an example of what the problem looks like on screen
 * (`lines`) and margin notes that explain the important lines (`notes`, where
 * `line` is the 1-based line number the note points at). The examples are generic
 * and contain no customer data. `kind: 'list'` shows the lines as plain symptoms.
 * The first three entries are the featured ones.
 */
export const cases = [
  {
    id: 'sso',
    tab: 'Users can’t sign in with SSO',
    title: 'SSO (SAML) sign-in and setup',
    trace: {
      kind: 'code',
      caption: 'Part of a SAML response from the identity provider',
      lines: [
        '<saml:Subject>',
        '  <saml:NameID Format="…:emailAddress">j.doe@customer.com</saml:NameID>',
        '</saml:Subject>',
        '<ds:X509Certificate>MIIC8DCCAdigAwIBAgIQ…</ds:X509Certificate>',
        '',
        'Result: SSO sign-in failed. No user matches the NameID in the assertion.',
      ],
      notes: [
        { line: 2, text: 'The identifier the identity provider sends. It must match the user’s SSO identifier on the platform exactly.' },
        { line: 4, text: 'The signing certificate. If it was renewed on one side only, every user is refused, not just one.' },
      ],
    },
    symptom:
      'One user, or a whole company, is sent back to the login page or sees an access error after signing in with their identity provider.',
    steps: [
      'Find out whether it affects one user or everyone. Everyone usually points to configuration; one user usually points to the account.',
      'For one user: check the account exists, is enabled for SSO and matches the identifier the identity provider sends.',
      'For everyone: compare the identity provider’s settings with the platform’s SSO configuration, including the signing certificate and its expiry.',
      'Once sign-in works, check the user’s role and access.',
    ],
    fixes:
      'Correct the user’s SSO identifier, role or access, or update the SSO configuration. I also help customers set up and change SSO configurations.',
    tools: ['SSO (SAML)', 'User & role administration'],
  },
  {
    id: 'api',
    tab: 'API call returns 401 or 403',
    title: 'REST API failures, reproduced in Postman',
    trace: {
      kind: 'code',
      caption: 'The customer’s request, rebuilt in Postman, and the two answers that look alike',
      lines: [
        'POST /imports/{importId}/tasks',
        'Authorization: Bearer ••••••••••••',
        'Content-Type: application/json',
        '',
        'HTTP/1.1 401 Unauthorized',
        'HTTP/1.1 403 Forbidden',
      ],
      notes: [
        { line: 2, text: 'Rebuild the exact request: same endpoint, headers and body. Most failures repeat here within minutes.' },
        { line: 5, text: '401: the platform doesn’t accept who is calling. Check how the token or credentials are made, and whether they expired.' },
        { line: 6, text: '403: it knows who is calling, but that user may not do this. Check the integration user’s role and access.' },
      ],
    },
    symptom:
      'A customer’s own integration calls the platform’s REST API and starts getting 401, 403 or 404 responses.',
    steps: [
      'Rebuild the exact request in Postman: same endpoint, headers and body.',
      '401: check how the token or credentials are created, and whether they have expired.',
      '403: check the integration user’s role and access to the data it calls.',
      '404 or a bad request: check the IDs in the URL and the payload format against the API documentation.',
    ],
    fixes:
      'Refresh the credentials or token, correct the IDs, headers or payload, or adjust the user’s role. Real product defects go to engineering through Jira with the steps to reproduce.',
    tools: ['Postman', 'REST APIs', 'JSON', 'Jira'],
  },
  {
    id: 'scripts',
    tab: 'Integration script fails to authenticate',
    title: 'Integration scripts: certificates, JDBC and proxies',
    trace: {
      kind: 'code',
      caption: 'The end of a failed run’s log',
      lines: [
        '$ ./run_import.sh',
        'ERROR  Unable to connect to the platform',
        'javax.net.ssl.SSLHandshakeException: PKIX path building failed',
      ],
      notes: [
        { line: 2, text: 'The script never reached the platform, so the problem is on the way there, not in the data.' },
        { line: 3, text: 'Java couldn’t build a trusted certificate chain to the server. Check the proxy in between and the certificates the script uses.' },
      ],
    },
    symptom:
      'A scheduled import or export stops running, and its log ends in an authentication, TLS or database error.',
    steps: [
      'Read the full log with the customer and re-run the script to reproduce the failure.',
      'Check the certificate the script signs in with: its expiry, and whether it was replaced without updating the script.',
      'Check the proxy settings the script uses, and whether a corporate proxy sits between the server and the platform.',
      'For database sources, verify the JDBC URL, driver and credentials, and run the query on its own.',
    ],
    fixes:
      'Renew or re-register the certificate, correct the proxy host and port, fix the JDBC connection details, then re-run and confirm the data loaded.',
    tools: ['Command line', 'Integration logs', 'SQL'],
  },
  {
    id: 'storage',
    tab: 'Cloud storage connector fails',
    title: 'Cloud storage connectors: AWS S3 and Azure Blob',
    trace: {
      kind: 'code',
      caption: 'How the two clouds say “not allowed”',
      lines: ['S3     AccessDenied: Access Denied', 'Azure  AuthorizationPermissionMismatch'],
      notes: [
        { line: 1, text: 'The keys work, but don’t allow this bucket or folder.' },
        { line: 2, text: 'The SAS token or role doesn’t allow this operation, such as read or list. Check what it grants and when it expires.' },
      ],
    },
    symptom: 'A scheduled cloud integration fails, or it runs but picks up no file.',
    steps: [
      'Check the connection details: bucket or container, folder path and region.',
      'Check the credentials: access keys or SAS token, their expiry and the permissions they grant.',
      'Compare the file name, format and location with what the integration expects.',
      'Run the integration manually and read its run history.',
    ],
    fixes:
      'Update the keys or SAS token, correct the path or region, agree permission changes with the customer’s cloud team, or set the connection up again.',
    tools: ['AWS S3', 'Azure Blob Storage', 'Run history'],
  },
  {
    id: 'powerbi',
    tab: 'Power BI refresh can’t authenticate',
    title: 'Power BI integration authentication',
    trace: {
      kind: 'code',
      caption: 'The refresh error in Power BI',
      lines: ['Power BI  Failed to update data source credentials'],
      notes: [{ line: 1, text: 'Power BI couldn’t sign in to the source. First find out which account it uses, and how.' }],
    },
    symptom:
      'Scheduled refreshes of a Power BI report that pulls data from the platform fail with a credentials or sign-in error.',
    steps: [
      'Check which account the connection signs in with, and how: password, SSO or token.',
      'Confirm that account can still sign in to the platform and still has access to the data.',
      'Test the same sign-in outside Power BI, to separate a platform problem from a Power BI one.',
    ],
    fixes:
      'Update the credentials or sign-in method the connection uses, or restore the account’s access. In my current role I fixed authentication failures in a customer’s Power BI integration.',
    tools: ['Power BI', 'User & role administration'],
  },
  {
    id: 'performance',
    tab: 'Model is slow or shows errors',
    title: 'Application errors and performance',
    trace: {
      kind: 'list',
      caption: 'What customers report',
      lines: [
        'Model takes several minutes to open',
        'Formula shows an error after a list was changed',
        'Workspace is almost full',
      ],
      notes: [],
    },
    symptom:
      'Customers see errors in their calculations, wait minutes for a model, or are warned that the workspace is nearly full.',
    steps: [
      'Reproduce the error and trace it to the formula, module or list behind it.',
      'Check recent changes to the model and its lists.',
      'Check workspace usage and which parts of the model take the most space.',
    ],
    fixes:
      'Guide the customer to correct the formula or list, and to reduce what fills the workspace, or escalate a product defect to engineering. Level 1 and Level 2 Model Building training helps here.',
    tools: ['Model Building (Level 1 & 2)', 'SQL', 'Jira'],
  },
  {
    id: 'incidents',
    tab: 'P1 during a platform outage',
    title: 'Production incidents and root cause analysis',
    trace: {
      kind: 'code',
      caption: 'A Grafana alert at the start of an incident',
      lines: ['[FIRING:1] Error rate above threshold'],
      notes: [{ line: 1, text: 'First questions: how many customers, and since when? The dashboards answer both.' }],
    },
    symptom:
      'During a platform incident, many customers report the same problem at once and the ticket queue spikes.',
    steps: [
      'Watch Grafana dashboards and alerts to confirm the scope and when it started.',
      'Triage incoming tickets by severity to meet SLAs.',
      'Keep customers updated, and escalate to engineering through Jira with the evidence.',
      'After recovery, validate the data with SQL and confirm with customers.',
    ],
    fixes:
      'Afterwards, analyse recurring issues, document the root cause, write the KB article or SOP, and train new joiners on it.',
    tools: ['Grafana', 'ServiceNow', 'Jira', 'SQL', 'Confluence'],
  },
];

/* ------------------------------------------------------------------ */
/* Education & training                                                */
/* ------------------------------------------------------------------ */

export const education = {
  degree: 'M.Sc. Computer Science',
  school: 'Hindustan College of Arts and Science',
  years: '2020 – 2022',
  score: '85%',
};

export const training = [
  { name: 'Level 2 Model Building', issuer: 'Anaplan Academy', year: '' },
  { name: 'Level 1 Model Building', issuer: 'Anaplan Academy', year: '' },
  { name: 'Cybersecurity Virtual Experience Program', issuer: 'Mastercard, via Forage', year: '2023' },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  heading: 'Hiring for support or implementation?',
  text: 'I’m looking for Technical Support Engineer and Implementation Engineer roles in Chennai, Bangalore, Hyderabad or remote (India). If you’re hiring for one, I’d like to hear from you.',
  /**
   * Contact form delivery. Get a free access key at https://web3forms.com
   * (enter your email, the key arrives by email) and paste it between the quotes.
   * While this is empty, the form opens the visitor's email app with the message filled in.
   */
  web3formsKey: '',
};
