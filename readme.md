# Awesome ATS Resume [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of resources on how applicant tracking systems (ATS) read resumes, how to format them, and which free tools help check them.

**Maintained by [workhunt.ai](https://workhunt.ai)**, which rewrites your resume for each job you apply to.

## Contents

- [Free ATS checkers](#free-ats-checkers)
- [Resume builders](#resume-builders)
- [How ATS works](#how-ats-works)
- [Behaviour by vendor](#behaviour-by-vendor)
  - [Workday](#workday)
  - [Greenhouse](#greenhouse)
  - [Lever](#lever)
  - [iCIMS](#icims)
  - [Taleo](#taleo)
  - [Ashby](#ashby)
- [Formatting rules](#formatting-rules)
- [Templates](#templates)
- [Keyword research](#keyword-research)
- [Guides and studies](#guides-and-studies)

## Free ATS checkers

- [workhunt.ai ATS checker](https://workhunt.ai/ats-checker/) - Open-source checker that scores keywords, formatting and structure in your browser, so the resume is never uploaded anywhere.
- [Resume Checker - Enhancv](https://enhancv.com/resume-checker/) - Free checker that runs 27 ATS and formatting checks on an uploaded resume. The page does not say that an account is needed.
- [Free Resume Scanner - Jobscan](https://www.jobscan.co/resume-checker) - Free match report that compares a resume with a job description across more than 30 checks.
- [ATS X-Ray - Checkr](https://personal.checkr.com/tools/ats-xray) - Shows how an ATS parses an uploaded resume and flags issues such as two-column layouts, with no account needed.

## Resume builders

- [workhunt.ai browser extension](https://workhunt.ai/extension/) - Rewrites your resume for the job post you have open, matches it to that posting's keywords, and fills in the application form.
- [Reactive Resume](https://github.com/amruthpillai/reactive-resume) - Free, open-source resume builder with MIT-licensed code.
- [JSON Resume](https://jsonresume.org) - Open standard that keeps your resume as JSON data and publishes it as a website, PDF or Word file through themes.
- [RenderCV](https://github.com/rendercv/rendercv) - MIT-licensed command-line tool that turns a YAML file into a typeset PDF resume.

## How ATS works

- [Applicant tracking system - Wikipedia](https://en.wikipedia.org/wiki/Applicant_tracking_system) - Short overview of what an ATS does, from handling applications to extracting data from resumes and ranking applicants.
- [What is resume parsing? - Recruiterflow](https://recruiterflow.com/glossary/resume-parsing/) - Explains that parsing turns a resume into structured fields, and that a parser does not decide who is qualified.
- [Applicant tracking system - Workday](https://www.workday.com/en-us/topics/hr/applicant-tracking-system.html) - Workday's overview of what an ATS does, including parsing engines that pull education and work history from resumes.

## Behaviour by vendor

### Workday

- [Set up prospects and candidates - Workday Administrator Guide](https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/candidates/set-up-prospects-and-candidates/hdc1552497830785.html) - Shows how a parsed resume fills application fields, and that Languages and Skills are not filled automatically.
- [HiredScore FAQ - Workday](https://doc.workday.com/hiredscore/en-us/workday-hiredscore/recruiter-productivity-/faq--hiredscore-general.html) - Says HiredScore does not assign a grade when it cannot parse a candidate's resume.

### Greenhouse

- [Unsuccessful resume parse - Greenhouse Support](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse) - Lists what makes parsing fail, such as files over 2.5MB and images, tables or columns that confuse the parser.
- [Why didn't the candidate's resume import correctly? - Greenhouse Support](https://support.greenhouse.io/hc/en-us/articles/200721684-Why-didn-t-the-candidate-s-resume-import-correctly) - Covers common import failures, including non-standard file types and resumes with too little information.
- [Manually adding candidates - Greenhouse Support](https://support.greenhouse.io/hc/en-us/articles/115002195063-VIDEO-Manually-Adding-Candidates) - Recommends checking the parsed fields after upload, because embedded images or unusual layouts can import incorrectly.

### Lever

- [Lever API documentation](https://hire.lever.co/developer/documentation) - Says an uploaded resume is parsed and its extracted data used to autofill the contact's details when an opportunity is created.

### iCIMS

- [What is CV resume parsing? - iCIMS](https://www.icims.com/en-gb/blog/what-is-cv-resume-parsing/) - iCIMS's plain explanation of what a parser pulls out of a Word or PDF file.

### Taleo

- [Plain Text Resume Parsing for Mobile Devices - Oracle Taleo docs](https://docs.oracle.com/en/cloud/saas/taleo-enterprise/22d/otcug/c-plaintextresumeparsingmobile.html) - Explains how pasted resume text pre-fills an application when the Resume Upload block allows pasting.
- [Configuring the Create Candidate File - Oracle Taleo docs](https://docs.oracle.com/en/cloud/saas/taleo-enterprise/22c/otrcg/c-configuringcreatecandidateadmin.html) - Notes that recruiters need both "Attach a file" permissions for resume parsing to work when they create a candidate.
- [Attachments - Oracle Taleo docs](https://docs.oracle.com/en/cloud/saas/taleo-enterprise/22d/otrcg/c-attachment.html) - Explains that files attached through resume parsing are marked as resumes automatically, and how to remove that tag.

### Ashby

- [Bulk Import: Email Import - Ashby Docs](https://docs.ashbyhq.com/bulk-import-email-import) - Explains that an uploaded resume creates a candidate profile, with the parsed details in the Summary tab and the file kept in the Resume tab.
- [AI-Assisted Application Review - Ashby](https://www.ashbyhq.com/blog/product/ai-assisted-application-review) - Describes the separate AI step that checks resumes against job criteria and marks each one as Meets or Does not Meet.

## Formatting rules

- [Common ATS resume formatting mistakes - Santa Clara University Career Center](https://www.scu.edu/careercenter/toolkit/job-scan-common-ats-resume-formatting-mistakes/) - Covers graphics, tables and details placed in headers or footers, which parsers often skip.
- [Applicant Tracking Systems - UMSL Career Services](https://www.umsl.edu/career-services/resources/resumes-and-interviewing/applicant-tracking-systems.html) - Advises a simple .docx or .pdf with spelled-out acronyms, and no templates, tables, columns or headers.
- [Navigating Applicant Tracking Systems - MCPHS Career Development Center](https://www.mcphs.edu/academics/career-development-center/job-internship-search/interviewing/navigating-applicant-tracking-systems) - Recommends a conventional layout with standard fonts and headings, and no key information in headers or footers.
- [Formatting Matters - University of Toronto Mississauga Career Centre](https://www.utm.utoronto.ca/careers/formatting-matters) - Suggests pasting the resume into a plain-text document to check that nothing is scrambled or missing.

## Templates

- [workhunt.ai resume templates](https://workhunt.ai/resume-templates/) - Six single-column resume layouts, each offered as a PDF download, from the plain Minimal design to the more formal Classic one.
- [Resume Template - General 2.0, Saint Mary's University of Minnesota](https://careerservices.smumn.edu/resources/resume-template-general-2-0/) - Word (.docx) template that the page describes as a single-column, ATS-friendly layout for any job seeker.
- [Jake's Resume - Overleaf](https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs) - Single-column LaTeX resume that compiles to PDF in Overleaf, under the MIT license. Use it only if you are comfortable editing LaTeX.
- [ATS-Proof Resume Templates](https://github.com/Martin-99666/ats-proof-resume-templates) - Single-column Markdown, LaTeX, and print HTML-to-PDF resume templates tested against Workday, Greenhouse, Lever, and Taleo, under the MIT license.

## Keyword research

- [O*NET OnLine](https://www.onetonline.org) - US Department of Labor database of occupations with their skills and tasks, licensed under CC BY 4.0.
- [ESCO](https://esco.ec.europa.eu/en/about-esco/what-esco) - European Commission classification of skills and occupations in many languages, free to consult.
- [Lightcast Open Skills](https://lightcast.io/open-skills) - Skills taxonomy of more than 34,000 skills that you can browse for free.

## Guides and studies

- [Answer to U.S. labor shortage? 'Hidden' workforce - Harvard Gazette](https://news.harvard.edu/gazette/story/2021/09/new-study-says-hidden-workers-are-being-excluded/) - Summarises the Hidden Workers study and its argument that automated keyword filters can exclude qualified candidates.
- [How to tap the talent automated HR platforms miss - Harvard Business School Working Knowledge](https://www.library.hbs.edu/working-knowledge/how-to-tap-the-talent-automated-hr-platforms-miss) - Joseph Fuller's piece on how automated applicant tracking screens out qualified people who do not match every listed requirement.
- [How To Write an ATS-Friendly Resume - Indeed](https://www.indeed.com/career-advice/resumes-cover-letters/ats-resume) - Career guide on layouts that ATS can misread and which section headings to use. It also promotes Indeed's own tools.

## Contributing

Suggestions are welcome. Read [contributing.md](contributing.md) first, especially the entry format rules.

---

This list is dedicated to the public domain under [CC0 1.0](license).
