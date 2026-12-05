import { p } from "./curated-p.js";
import type { CuratedSite } from "./curated.js";

/**
 * Second pass of free, keyless public JSON APIs for teaching agencies (tutoring firms, test-prep, curriculum and e-learning providers,
 * education recruiters), centred on the United States: NCES school, college and district lookups, NAEP results, Common Core and state
 * standards, US university course catalogues and MIT open courseware, US libraries, archives and museums, Supreme Court and civics
 * sources, NASA, NOAA, USGS and other US science agencies for lesson material, plus library catalogues, dictionaries, museums,
 * parliaments, music and school-holiday sources from other countries. Every operation was checked by hand (robots.txt, HTTP 200,
 * JSON, size) with the example values below.
 */
export const TEACHING_2: CuratedSite[] = [
  // ---------- US schools, districts, colleges and national test results ----------
  {
    slug: "us-nces-edge-school-locations",
    name: "NCES EDGE School and College Locations (US)",
    description: "Look up US public schools, colleges and school districts from the National Center for Education Statistics: names, addresses, coordinates, NCES and IPEDS ids, filtered by state, city or name.",
    category: "education",
    homepage: "https://nces.ed.gov/programs/edge/",
    baseUrl: "https://nces.ed.gov",
    ops: [
      {
        path: "/opengis/rest/services/K12_School_Locations/EDGE_GEOCODE_PUBLICSCH_2223/MapServer/0/query",
        operationId: "findPublicSchools",
        summary: "Find US public schools (2022-23) by state, city or name",
        tags: ["schools", "us"],
        params: [
          p("where", "string", "STATE='DC'", { required: true, description: "SQL-style filter on fields such as STATE (two-letter code), CITY, NAME, ZIP, NCESSCH or LEAID, e.g. STATE='VT' AND CITY='BURLINGTON' or NAME LIKE '%LINCOLN%'" }),
          p("outFields", "string", "NCESSCH,LEAID,NAME,STREET,CITY,STATE,ZIP,NMCNTY,LAT,LON", { required: true, description: "Comma-separated fields to return" }),
          p("returnGeometry", "boolean", false, { required: true, description: "Leave false; LAT and LON are already in the fields" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum number of schools to return" }),
          p("f", "string", "json", { required: true, description: "Always json" }),
        ],
      },
      {
        path: "/opengis/rest/services/Postsecondary_School_Locations/EDGE_GEOCODE_POSTSECONDARYSCH_2223/MapServer/0/query",
        operationId: "findColleges",
        summary: "Find US colleges and universities (IPEDS, 2022-23) by state, city or name",
        tags: ["colleges", "us"],
        params: [
          p("where", "string", "STATE='DC'", { required: true, description: "SQL-style filter on fields such as STATE, CITY, NAME, ZIP or UNITID, e.g. NAME LIKE '%Community College%' AND STATE='OH'" }),
          p("outFields", "string", "UNITID,NAME,STREET,CITY,STATE,ZIP,NMCNTY,LAT,LON", { required: true, description: "Comma-separated fields to return" }),
          p("returnGeometry", "boolean", false, { required: true, description: "Leave false; LAT and LON are already in the fields" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum number of institutions to return" }),
          p("f", "string", "json", { required: true, description: "Always json" }),
        ],
      },
      {
        path: "/opengis/rest/services/School_District_Boundaries/EDGE_SCHOOLDISTRICT_TL23_SY2223/MapServer/0/query",
        operationId: "findSchoolDistricts",
        summary: "Find US school districts by state or name (names and ids, no shapes)",
        tags: ["districts", "us"],
        params: [
          p("where", "string", "STATEFP='50' AND NAME LIKE '%Burlington%'", { required: true, description: "SQL-style filter on STATEFP (two-digit state FIPS code), NAME or GEOID (the district's LEA id)" }),
          p("outFields", "string", "GEOID,NAME,STATEFP,LOGRADE,HIGRADE", { required: true, description: "Comma-separated fields to return" }),
          p("returnGeometry", "boolean", false, { required: true, description: "Leave false to get names and ids without the boundary shape" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum number of districts to return" }),
          p("f", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  {
    slug: "us-naep-nations-report-card",
    name: "NAEP Data Service (The Nation's Report Card)",
    description: "Get official US National Assessment of Educational Progress results: average scores in maths, reading and other subjects by grade, year, state and student group.",
    category: "education",
    homepage: "https://www.nationsreportcard.gov/api_documentation.aspx",
    baseUrl: "https://www.nationsreportcard.gov",
    ops: [
      {
        path: "/Dataservice/GetAdhocData.aspx",
        operationId: "getNaepScores",
        summary: "Average NAEP scores for a subject, grade, year and jurisdiction",
        tags: ["test-results", "us"],
        params: [
          p("type", "string", "data", { required: true, description: "Always data" }),
          p("subject", "string", "mathematics", { required: true, description: "Subject: mathematics, reading, science, writing, civics or history" }),
          p("grade", "integer", 8, { required: true, description: "Grade: 4, 8 or 12" }),
          p("subscale", "string", "MRPCM", { required: true, description: "Scale code: MRPCM (maths composite), RRPCM (reading composite), SRPUV (science overall)" }),
          p("variable", "string", "TOTAL", { required: true, description: "Student group variable: TOTAL (all students), GENDER, SDRACE (race/ethnicity), SLUNCH3 (school lunch eligibility)" }),
          p("jurisdiction", "string", "NP", { required: true, description: "NP for national public, or a two-letter state code such as CA or TX; separate several with commas" }),
          p("stattype", "string", "MN:MN", { required: true, description: "Statistic: MN:MN for the average score" }),
          p("Year", "string", "2019", { required: true, description: "Assessment year, e.g. 2019 or 2022; separate several with commas" }),
        ],
      },
    ],
  },
  {
    slug: "us-common-standards-project",
    name: "Common Standards Project (US academic standards)",
    description: "Browse the academic standards of every US state and many organisations (Common Core, NGSS, state standards): list jurisdictions, the standard sets each has by subject and grade, and the full text of each standard.",
    category: "education",
    homepage: "https://commonstandardsproject.com/developers",
    baseUrl: "https://api.commonstandardsproject.com",
    ops: [
      {
        path: "/api/v1/jurisdictions",
        operationId: "listJurisdictions",
        summary: "List states and organisations that publish standards",
        tags: ["standards"],
        params: [],
      },
      {
        path: "/api/v1/jurisdictions/{jurisdictionId}",
        operationId: "getJurisdiction",
        summary: "List the standard sets (subject and grade) of a state or organisation",
        tags: ["standards"],
        params: [
          p("jurisdictionId", "string", "67810E9EF6944F9383DCC602A3484C23", { in: "path", description: "Jurisdiction id from listJurisdictions (example: Common Core State Standards)" }),
        ],
      },
      {
        path: "/api/v1/standard_sets/{standardSetId}",
        operationId: "getStandardSet",
        summary: "Get every standard in a standard set, with codes and full text",
        tags: ["standards"],
        params: [
          p("standardSetId", "string", "67810E9EF6944F9383DCC602A3484C23_D10003FB_grade-01", { in: "path", description: "Standard set id from getJurisdiction (example: Common Core Mathematics, Grade 1)" }),
        ],
      },
    ],
  },
  {
    slug: "us-georgia-standards-case",
    name: "Georgia Standards of Excellence (CASE)",
    description: "Georgia's official K-12 academic standards as machine-readable frameworks: list the frameworks for each subject and course and get their details.",
    category: "education",
    homepage: "https://case.georgiastandards.org",
    baseUrl: "https://case.georgiastandards.org",
    ops: [
      {
        path: "/ims/case/v1p0/CFDocuments",
        operationId: "listFrameworks",
        summary: "List the published standards frameworks",
        tags: ["standards"],
        params: [
          p("limit", "integer", 5, { description: "Maximum number of frameworks" }),
          p("offset", "integer", 0, { description: "Number of frameworks to skip" }),
        ],
      },
      {
        path: "/ims/case/v1p0/CFDocuments/{id}",
        operationId: "getFramework",
        summary: "Get the details of one standards framework",
        tags: ["standards"],
        params: [
          p("id", "string", "00fcf0e2-b9c3-11e7-a4ad-47f36833e889", { in: "path", description: "Framework identifier from listFrameworks (example: a Georgia framework)" }),
        ],
      },
    ],
  },
  {
    slug: "us-texas-teks-case",
    name: "Texas Essential Knowledge and Skills (TEKS, CASE)",
    description: "The Texas Education Agency's official curriculum standards (TEKS) as machine-readable frameworks: list the subject frameworks and get their details.",
    category: "education",
    homepage: "https://teks.texasgateway.org",
    baseUrl: "https://teks.texasgateway.org",
    ops: [
      {
        path: "/ims/case/v1p0/CFDocuments",
        operationId: "listFrameworks",
        summary: "List the published standards frameworks",
        tags: ["standards"],
        params: [
          p("limit", "integer", 5, { description: "Maximum number of frameworks" }),
          p("offset", "integer", 0, { description: "Number of frameworks to skip" }),
        ],
      },
      {
        path: "/ims/case/v1p0/CFDocuments/{id}",
        operationId: "getFramework",
        summary: "Get the details of one standards framework",
        tags: ["standards"],
        params: [
          p("id", "string", "c22d9405-c1f7-51e6-9883-b3c807e67e6c", { in: "path", description: "Framework identifier from listFrameworks (example: English Language Arts and Reading)" }),
        ],
      },
    ],
  },
  {
    slug: "us-opensalt-standards",
    name: "OpenSALT Standards Frameworks",
    description: "An open repository of US competency and standards frameworks in the IMS CASE format, including state standards and career-readiness frameworks.",
    category: "education",
    homepage: "https://opensalt.net",
    baseUrl: "https://opensalt.net",
    ops: [
      {
        path: "/ims/case/v1p0/CFDocuments",
        operationId: "listFrameworks",
        summary: "List the published standards frameworks",
        tags: ["standards"],
        params: [
          p("limit", "integer", 5, { description: "Maximum number of frameworks" }),
          p("offset", "integer", 0, { description: "Number of frameworks to skip" }),
        ],
      },
      {
        path: "/ims/case/v1p0/CFDocuments/{id}",
        operationId: "getFramework",
        summary: "Get the details of one standards framework",
        tags: ["standards"],
        params: [
          p("id", "string", "c5fb0812-d7cb-11e8-824f-0242ac160002", { in: "path", description: "Framework identifier from listFrameworks (example: PCG Compendium for Mathematics)" }),
        ],
      },
    ],
  },
  // ---------- US university course catalogues and open courseware ----------
  {
    slug: "us-mit-learn",
    name: "MIT Learn (MIT OpenCourseWare and open courses)",
    description: "Search MIT's free learning materials, including OpenCourseWare courses, MITx courses, videos and podcasts, with topics, departments, level and links.",
    category: "education",
    homepage: "https://learn.mit.edu",
    baseUrl: "https://api.learn.mit.edu",
    ops: [
      {
        path: "/api/v1/learning_resources_search/",
        operationId: "searchLearningResources",
        summary: "Search MIT courses and learning resources by keyword",
        tags: ["courses", "oer"],
        params: [
          p("q", "string", "calculus", { required: true, description: "Search words" }),
          p("limit", "integer", 5, { description: "Results per page" }),
          p("offset", "integer", 0, { description: "Results to skip" }),
          p("resource_type", "string", "course", { description: "course, program, video, podcast or learning_path" }),
          p("free", "boolean", true, { description: "Only free resources" }),
        ],
      },
      {
        path: "/api/v1/courses/",
        operationId: "listCourses",
        summary: "List MIT courses",
        tags: ["courses"],
        params: [
          p("limit", "integer", 5, { description: "Results per page" }),
          p("offset", "integer", 0, { description: "Results to skip" }),
        ],
      },
    ],
  },
  {
    slug: "us-mit-fireroad",
    name: "FireRoad (MIT subject catalogue)",
    description: "Look up MIT subjects: search the catalogue by keyword and get titles, units, prerequisites, terms offered and student ratings.",
    category: "education",
    homepage: "https://fireroad.mit.edu/reference/",
    baseUrl: "https://fireroad.mit.edu",
    ops: [
      {
        path: "/courses/search/{query}",
        operationId: "searchMitSubjects",
        summary: "Search MIT subjects by keyword or subject number",
        tags: ["courses"],
        params: [
          p("query", "string", "calculus", { in: "path", description: "Search words or a subject number such as 18.01" }),
        ],
      },
    ],
  },
  {
    slug: "us-umd-io",
    name: "umd.io (University of Maryland courses)",
    description: "Open data on University of Maryland courses: search the catalogue by department and get a course's description, credits, grading and prerequisites.",
    category: "education",
    homepage: "https://beta.umd.io",
    baseUrl: "https://api.umd.io",
    ops: [
      {
        path: "/v1/courses",
        operationId: "listUmdCourses",
        summary: "List University of Maryland courses, optionally for one department",
        tags: ["courses"],
        params: [
          p("per_page", "integer", 5, { description: "Results per page (max 100)" }),
          p("page", "integer", 1, { description: "Page number" }),
          p("dept_id", "string", "MATH", { description: "Four-letter department code" }),
        ],
      },
      {
        path: "/v1/courses/{courseId}",
        operationId: "getUmdCourse",
        summary: "Get one University of Maryland course",
        tags: ["courses"],
        params: [
          p("courseId", "string", "MATH140", { in: "path", description: "Course id, e.g. MATH140" }),
        ],
      },
    ],
  },
  {
    slug: "us-planetterp",
    name: "PlanetTerp (UMD course grades and reviews)",
    description: "See average grades, professors and student reviews for University of Maryland courses, useful for showing students how real US college courses are graded.",
    category: "education",
    homepage: "https://planetterp.com/api/",
    baseUrl: "https://planetterp.com",
    ops: [
      {
        path: "/api/v1/course",
        operationId: "getCourseGrades",
        summary: "Average GPA, professors and description for a course",
        tags: ["courses", "grades"],
        params: [
          p("name", "string", "MATH140", { required: true, description: "Course code, e.g. MATH140" }),
        ],
      },
      {
        path: "/api/v1/courses",
        operationId: "listDepartmentCourses",
        summary: "List courses in a department with average GPA",
        tags: ["courses"],
        params: [
          p("department", "string", "MATH", { required: true, description: "Four-letter department code" }),
          p("limit", "integer", 5, { description: "Maximum number of courses (max 100)" }),
          p("offset", "integer", 0, { description: "Courses to skip" }),
        ],
      },
    ],
  },
  {
    slug: "us-anteater-api-uci",
    name: "Anteater API (UC Irvine courses)",
    description: "Open data on University of California, Irvine courses: titles, descriptions, units, prerequisites and general-education categories by department.",
    category: "education",
    homepage: "https://docs.anteaterapi.com",
    baseUrl: "https://anteaterapi.com",
    ops: [
      {
        path: "/v2/rest/courses",
        operationId: "listUciCourses",
        summary: "List UC Irvine courses in a department",
        tags: ["courses"],
        params: [
          p("department", "string", "MATH", { required: true, description: "Department code, e.g. MATH, COMPSCI, BIO SCI" }),
          p("take", "integer", 5, { required: true, description: "Number of courses to return" }),
          p("skip", "integer", 0, { description: "Courses to skip" }),
        ],
      },
    ],
  },
  {
    slug: "us-penn-course-review",
    name: "Penn Courses (University of Pennsylvania catalogue)",
    description: "Search the current University of Pennsylvania course catalogue by keyword or department code, with titles, descriptions, credits and quality and difficulty ratings.",
    category: "education",
    homepage: "https://penncoursereview.com/api/documentation/",
    baseUrl: "https://penncoursereview.com",
    ops: [
      {
        path: "/api/base/current/search/courses/",
        operationId: "searchPennCourses",
        summary: "Search this semester's Penn courses",
        tags: ["courses"],
        params: [
          p("search", "string", "CIS-1", { required: true, description: "Keyword, department code or course code prefix" }),
        ],
      },
    ],
  },
  {
    slug: "us-ohio-state-classes",
    name: "Ohio State University Class Search",
    description: "Search Ohio State University's class schedule by keyword and get course titles, descriptions, subjects, catalogue numbers and sections.",
    category: "education",
    homepage: "https://classes.osu.edu",
    baseUrl: "https://content.osu.edu",
    ops: [
      {
        path: "/v2/classes/search",
        operationId: "searchOsuClasses",
        summary: "Search Ohio State classes by keyword",
        tags: ["courses"],
        params: [
          p("q", "string", "swahili", { required: true, description: "Search words (use a specific phrase to keep the result small)" }),
          p("p", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  // ---------- US libraries, archives and public-domain literature ----------
  {
    slug: "us-library-of-congress",
    name: "Library of Congress Collections",
    description: "Browse the Library of Congress's digital collections, including its free-to-use picture sets and classic children's books, with titles, dates, images and links.",
    category: "education",
    homepage: "https://www.loc.gov/apis/json-and-yaml/",
    baseUrl: "https://www.loc.gov",
    ops: [
      {
        path: "/collections/{collection}/",
        operationId: "listCollectionItems",
        summary: "List items in a Library of Congress digital collection",
        tags: ["collections", "history"],
        params: [
          p("collection", "string", "childrens-book-selections", { in: "path", description: "Collection slug from the collection's web address, e.g. childrens-book-selections, civil-war-maps, abraham-lincoln-papers" }),
          p("fo", "string", "json", { required: true, description: "Always json" }),
          p("c", "integer", 5, { required: true, description: "Items per page" }),
          p("sp", "integer", 1, { description: "Page number" }),
          p("q", "string", "alice", { description: "Words to search for within the collection" }),
        ],
      },
      {
        path: "/free-to-use/",
        operationId: "listFreeToUseSets",
        summary: "List the Library's free-to-use and reuse picture sets",
        tags: ["images"],
        params: [
          p("fo", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  {
    slug: "us-hathitrust-bib",
    name: "HathiTrust Bibliographic API",
    description: "Check whether a book is in the HathiTrust Digital Library (a US research-library partnership) by ISBN, OCLC number or LCCN, and see whether the full text is freely viewable.",
    category: "education",
    homepage: "https://www.hathitrust.org/member-libraries/resources-for-librarians/data-resources/bibliographic-api/",
    baseUrl: "https://catalog.hathitrust.org",
    ops: [
      {
        path: "/api/volumes/brief/{idType}/{idFile}",
        operationId: "lookupVolume",
        summary: "Look up a book and its digitised copies by identifier",
        tags: ["books"],
        params: [
          p("idType", "string", "oclc", { in: "path", description: "Identifier type: oclc, isbn, lccn or htid" }),
          p("idFile", "string", "424023.json", { in: "path", description: "The identifier followed by .json, e.g. 424023.json" }),
        ],
      },
    ],
  },
  {
    slug: "us-librivox",
    name: "LibriVox (free public-domain audiobooks)",
    description: "Find free public-domain audiobooks read by volunteers, by title or author, with descriptions, running time, language and download links.",
    category: "media",
    homepage: "https://librivox.org/api/info",
    baseUrl: "https://librivox.org",
    ops: [
      {
        path: "/api/feed/audiobooks",
        operationId: "searchAudiobooks",
        summary: "Search audiobooks by title or author",
        tags: ["audiobooks", "literature"],
        params: [
          p("format", "string", "json", { required: true, description: "Always json" }),
          p("limit", "integer", 5, { description: "Maximum number of audiobooks" }),
          p("title", "string", "^alice", { description: "Title to match; start with ^ to match the beginning of the title" }),
          p("author", "string", "Twain", { description: "Author surname" }),
          p("offset", "integer", 0, { description: "Results to skip" }),
        ],
      },
    ],
  },
  {
    slug: "us-princeton-library-catalog",
    name: "Princeton University Library Catalog",
    description: "Search Princeton University Library's catalogue of books, journals, maps, scores and recordings, with authors, formats, dates and call numbers.",
    category: "education",
    homepage: "https://catalog.princeton.edu",
    baseUrl: "https://catalog.princeton.edu",
    ops: [
      {
        path: "/catalog.json",
        operationId: "searchPrincetonCatalog",
        summary: "Search the catalogue by keyword",
        tags: ["library", "search"],
        params: [
          p("q", "string", "einstein relativity", { required: true, description: "Search words" }),
          p("per_page", "integer", 3, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-princeton-digital-library",
    name: "Digital PUL (Princeton digitised collections)",
    description: "Search Princeton University Library's digitised manuscripts, maps, photographs and rare books that are free to view online.",
    category: "education",
    homepage: "https://dpul.princeton.edu",
    baseUrl: "https://dpul.princeton.edu",
    ops: [
      {
        path: "/catalog.json",
        operationId: "searchDigitalPul",
        summary: "Search the catalogue by keyword",
        tags: ["library", "search"],
        params: [
          p("q", "string", "map", { required: true, description: "Search words" }),
          p("per_page", "integer", 3, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-princeton-finding-aids",
    name: "Princeton University Library Finding Aids",
    description: "Search Princeton's archival collections and personal papers (for example Woodrow Wilson, F. Scott Fitzgerald, Toni Morrison) to find primary sources.",
    category: "education",
    homepage: "https://findingaids.princeton.edu",
    baseUrl: "https://findingaids.princeton.edu",
    ops: [
      {
        path: "/catalog.json",
        operationId: "searchFindingAids",
        summary: "Search the catalogue by keyword",
        tags: ["library", "search"],
        params: [
          p("q", "string", "wilson", { required: true, description: "Search words" }),
          p("per_page", "integer", 3, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-penn-state-library-catalog",
    name: "Penn State University Libraries Catalog",
    description: "Search the Penn State University Libraries catalogue of books, journals, media and maps, with authors, formats, dates and availability links.",
    category: "education",
    homepage: "https://catalog.libraries.psu.edu",
    baseUrl: "https://catalog.libraries.psu.edu",
    ops: [
      {
        path: "/catalog.json",
        operationId: "searchPennStateCatalog",
        summary: "Search the catalogue by keyword",
        tags: ["library", "search"],
        params: [
          p("q", "string", "franklin autobiography", { required: true, description: "Search words" }),
          p("per_page", "integer", 3, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-digital-commonwealth",
    name: "Digital Commonwealth (Massachusetts collections)",
    description: "Search photographs, maps, manuscripts, newspapers and other historical items from over 200 Massachusetts libraries, museums and archives, hosted by Boston Public Library.",
    category: "education",
    homepage: "https://www.digitalcommonwealth.org",
    baseUrl: "https://www.digitalcommonwealth.org",
    ops: [
      {
        path: "/search.json",
        operationId: "searchDigitalCommonwealth",
        summary: "Search Massachusetts historical collections",
        tags: ["archives", "history"],
        params: [
          p("q", "string", "school", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-ohio-memory",
    name: "Ohio Memory (Ohio history collections)",
    description: "Search the digital collections of the Ohio History Connection and State Library of Ohio: photographs, letters, newspapers, maps and objects from Ohio's past.",
    category: "education",
    homepage: "https://ohiomemory.org",
    baseUrl: "https://ohiomemory.org",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchOhioMemory",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "school", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-uw-digital-collections",
    name: "University of Washington Digital Collections",
    description: "Search the University of Washington Libraries' digitised photographs, maps and documents on the Pacific Northwest, Alaska and beyond.",
    category: "education",
    homepage: "https://digitalcollections.lib.washington.edu",
    baseUrl: "https://digitalcollections.lib.washington.edu",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchUwCollections",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "seattle", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-huntington-digital-library",
    name: "Huntington Digital Library",
    description: "Search digitised manuscripts, rare books, maps and photographs from the Huntington Library in California, strong on early American and British history.",
    category: "education",
    homepage: "https://hdl.huntington.org",
    baseUrl: "https://hdl.huntington.org",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchHuntington",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "map", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-illinois-digital-archives",
    name: "Illinois Digital Archives",
    description: "Search historical photographs, documents and newspapers from the Illinois State Library and libraries across Illinois.",
    category: "education",
    homepage: "https://www.idaillinois.org",
    baseUrl: "https://www.idaillinois.org",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchIllinoisArchives",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "lincoln", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  // ---------- US museums ----------
  {
    slug: "us-minneapolis-institute-of-art",
    name: "Minneapolis Institute of Art Collection",
    description: "Search over 90,000 artworks at the Minneapolis Institute of Art and get titles, artists, dates, materials, descriptions and image availability.",
    category: "media",
    homepage: "https://github.com/artsmia/collection-info",
    baseUrl: "https://search.artsmia.org",
    ops: [
      {
        path: "/{query}",
        operationId: "searchMiaArtworks",
        summary: "Search artworks by keyword",
        tags: ["art", "museum"],
        params: [
          p("query", "string", "monet", { in: "path", description: "Search words, e.g. an artist, subject or material" }),
        ],
      },
      {
        path: "/id/{id}",
        operationId: "getMiaArtwork",
        summary: "Get one artwork by id",
        tags: ["art", "museum"],
        params: [
          p("id", "integer", 1218, { in: "path", description: "Artwork id from a search result" }),
        ],
      },
    ],
  },
  {
    slug: "us-princeton-art-museum",
    name: "Princeton University Art Museum Collection",
    description: "Search the Princeton University Art Museum's collection and get full object records with makers, dates, cultures, materials and images.",
    category: "media",
    homepage: "https://data.artmuseum.princeton.edu",
    baseUrl: "https://data.artmuseum.princeton.edu",
    ops: [
      {
        path: "/search",
        operationId: "searchPrincetonArt",
        summary: "Search the museum's objects, makers or packages",
        tags: ["art", "museum"],
        params: [
          p("q", "string", "monet", { required: true, description: "Search words" }),
          p("type", "string", "artobjects", { required: true, description: "What to search: artobjects, makers, packages or all" }),
          p("size", "integer", 5, { required: true, description: "Number of results" }),
        ],
      },
      {
        path: "/objects/{id}",
        operationId: "getPrincetonArtObject",
        summary: "Get one object record",
        tags: ["art", "museum"],
        params: [
          p("id", "integer", 33757, { in: "path", description: "Object id from a search result" }),
        ],
      },
    ],
  },
  {
    slug: "us-whitney-museum",
    name: "Whitney Museum of American Art",
    description: "Browse the Whitney Museum's collection of twentieth-century and contemporary American art: artists, artworks and exhibitions.",
    category: "media",
    homepage: "https://whitney.org/about/website/api",
    baseUrl: "https://whitney.org",
    ops: [
      {
        path: "/api/artists",
        operationId: "listWhitneyArtists",
        summary: "List artists in the Whitney collection",
        tags: ["art", "museum"],
        params: [
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/api/artworks",
        operationId: "listWhitneyArtworks",
        summary: "List artworks in the Whitney collection",
        tags: ["art", "museum"],
        params: [
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/api/exhibitions",
        operationId: "listWhitneyExhibitions",
        summary: "List Whitney exhibitions",
        tags: ["art", "museum"],
        params: [
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  // ---------- US history and civics ----------
  {
    slug: "constitute-project",
    name: "Constitute (constitutions of the world)",
    description: "Read and compare national constitutions, including the US Constitution: find a country's constitution, get its full text, and browse the topics constitutions cover.",
    category: "government",
    homepage: "https://www.constituteproject.org",
    baseUrl: "https://www.constituteproject.org",
    ops: [
      {
        path: "/service/constitutions",
        operationId: "findConstitutions",
        summary: "Find the constitutions of a country",
        tags: ["constitutions", "civics"],
        params: [
          p("country", "string", "United_States_of_America", { required: true, description: "Country name with underscores, e.g. United_States_of_America, Ireland, South_Africa" }),
        ],
      },
      {
        path: "/service/html",
        operationId: "getConstitutionText",
        summary: "Get the full text of a constitution",
        tags: ["constitutions", "civics"],
        params: [
          p("cons_id", "string", "United_States_of_America_1992", { required: true, description: "Constitution id from findConstitutions" }),
        ],
      },
      {
        path: "/service/topics",
        operationId: "listConstitutionTopics",
        summary: "List the topics used to compare constitutions",
        tags: ["constitutions"],
        params: [
          p("lang", "string", "en", { required: true, description: "Language code: en, es or ar" }),
        ],
      },
    ],
  },
  {
    slug: "us-congress-committees",
    name: "US Congress Committees (unitedstates project)",
    description: "The current committees and subcommittees of the US House and Senate, with names, jurisdictions, addresses and websites, from the public-domain unitedstates project.",
    category: "government",
    homepage: "https://github.com/unitedstates/congress-legislators",
    baseUrl: "https://unitedstates.github.io",
    ops: [
      {
        path: "/congress-legislators/committees-current.json",
        operationId: "listCongressCommittees",
        summary: "List current House, Senate and joint committees",
        tags: ["congress", "civics"],
        params: [],
      },
    ],
  },
  {
    slug: "us-nps-historic-places",
    name: "National Register of Historic Places (US National Park Service)",
    description: "Find places listed on the US National Register of Historic Places by state, county, city or name.",
    category: "government",
    homepage: "https://www.nps.gov/subjects/nationalregister/data-downloads.htm",
    baseUrl: "https://mapservices.nps.gov",
    ops: [
      {
        path: "/arcgis/rest/services/cultural_resources/nrhp_locations/MapServer/0/query",
        operationId: "findHistoricPlaces",
        summary: "Find listed historic places",
        tags: ["history", "places"],
        params: [
          p("where", "string", "STATE='VERMONT' AND City='Burlington'", { required: true, description: "SQL-style filter on STATE (full name in capitals), County, City or RESNAME, e.g. RESNAME LIKE '%School%'" }),
          p("outFields", "string", "RESNAME,Address,City,County,STATE,NRIS_Refnum", { required: true, description: "Comma-separated fields to return" }),
          p("returnGeometry", "boolean", false, { required: true, description: "Set true to include coordinates" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum number of places" }),
          p("f", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  {
    slug: "us-nps-irma",
    name: "US National Park Service Statistics and Species",
    description: "Official US National Park Service data: yearly and monthly visitor numbers for any park and the checklist of species recorded in each park.",
    category: "government",
    homepage: "https://irmaservices.nps.gov",
    baseUrl: "https://irmaservices.nps.gov",
    ops: [
      {
        path: "/v3/rest/stats/visitation",
        operationId: "getParkVisitation",
        summary: "Monthly visitor numbers for one or more parks",
        tags: ["parks", "statistics"],
        params: [
          p("unitCodes", "string", "YELL", { required: true, description: "Four-letter park code(s), comma separated, e.g. YELL, GRCA, YOSE" }),
          p("startYear", "integer", 2022, { required: true, description: "First year" }),
          p("endYear", "integer", 2023, { required: true, description: "Last year" }),
        ],
      },
      {
        path: "/v3/rest/stats/total/{year}",
        operationId: "getNationalVisitation",
        summary: "Monthly visitor totals for the whole park system in a year",
        tags: ["parks", "statistics"],
        params: [
          p("year", "integer", 2023, { in: "path", description: "Year" }),
        ],
      },
      {
        path: "/v3/rest/npspecies/checklist/{parkCode}/{category}",
        operationId: "getParkSpecies",
        summary: "Species checklist for a park and category",
        tags: ["parks", "biodiversity"],
        params: [
          p("parkCode", "string", "YELL", { in: "path", description: "Four-letter park code" }),
          p("category", "string", "mammal", { in: "path", description: "Category: mammal, bird, reptile, amphibian, fish or vascular plant" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-epic",
    name: "NASA EPIC (daily images of the whole Earth)",
    description: "Get the daily natural-colour images of the sunlit side of Earth taken by NASA's EPIC camera a million miles away, with time and Sun and Moon positions.",
    category: "science",
    homepage: "https://epic.gsfc.nasa.gov/about/api",
    baseUrl: "https://epic.gsfc.nasa.gov",
    ops: [
      {
        path: "/api/natural",
        operationId: "latestEarthImages",
        summary: "Most recent day's images of Earth",
        tags: ["earth", "images"],
        params: [],
      },
      {
        path: "/api/natural/date/{date}",
        operationId: "earthImagesOnDate",
        summary: "Images of Earth taken on a date",
        tags: ["earth", "images"],
        params: [
          p("date", "string", "2024-04-08", { in: "path", description: "Date as YYYY-MM-DD (example: the 2024 total solar eclipse, with the Moon's shadow visible)" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-svs",
    name: "NASA Scientific Visualization Studio",
    description: "Find NASA's science visualisations and animations of Earth, the Sun, planets and the universe, with titles, descriptions and links.",
    category: "science",
    homepage: "https://svs.gsfc.nasa.gov/help/#apis",
    baseUrl: "https://svs.gsfc.nasa.gov",
    ops: [
      {
        path: "/api/search/",
        operationId: "searchVisualizations",
        summary: "Search NASA visualisations by keyword",
        tags: ["visualisations"],
        params: [
          p("search", "string", "eclipse", { required: true, description: "Search words" }),
          p("limit", "integer", 5, { description: "Maximum number of results" }),
        ],
      },
    ],
  },
  // ---------- NASA (keyless) ----------
  {
    slug: "us-nasa-mars-raw-images",
    name: "NASA Mars Rover Raw Images",
    description: "Get the latest raw photographs sent back by NASA's Perseverance rover on Mars, with camera, sol (Mars day) and capture time.",
    category: "science",
    homepage: "https://mars.nasa.gov/mars2020/multimedia/raw-images/",
    baseUrl: "https://mars.nasa.gov",
    ops: [
      {
        path: "/rss/api/",
        operationId: "latestMarsImages",
        summary: "Latest raw images from the Perseverance rover",
        tags: ["mars", "images"],
        params: [
          p("feed", "string", "raw_images", { required: true, description: "Always raw_images" }),
          p("category", "string", "mars2020", { required: true, description: "Always mars2020 (Perseverance)" }),
          p("feedtype", "string", "json", { required: true, description: "Always json" }),
          p("num", "integer", 5, { required: true, description: "Number of images" }),
          p("page", "integer", 0, { description: "Page number, starting at 0" }),
          p("sol", "integer", 1000, { description: "Only images from this Mars day" }),
        ],
      },
    ],
  },
  {
    slug: "us-jpl-horizons",
    name: "NASA JPL Horizons (Solar System bodies)",
    description: "Look up planets, moons, asteroids, comets and spacecraft in NASA JPL's Horizons system and get their physical and orbital facts.",
    category: "science",
    homepage: "https://ssd-api.jpl.nasa.gov/doc/horizons.html",
    baseUrl: "https://ssd.jpl.nasa.gov",
    ops: [
      {
        path: "/api/horizons_lookup.api",
        operationId: "lookupBody",
        summary: "Find a Solar System body's Horizons id by name",
        tags: ["astronomy"],
        params: [
          p("sstr", "string", "ceres", { required: true, description: "Name or designation to look up" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
        ],
      },
      {
        path: "/api/horizons.api",
        operationId: "getBodyData",
        summary: "Physical and orbital fact sheet for a body",
        tags: ["astronomy"],
        params: [
          p("format", "string", "json", { required: true, description: "Always json" }),
          p("COMMAND", "string", "'499'", { required: true, description: "Horizons id in single quotes, e.g. '499' for Mars, '301' for the Moon" }),
          p("OBJ_DATA", "string", "YES", { required: true, description: "Always YES" }),
          p("MAKE_EPHEM", "string", "NO", { required: true, description: "Always NO (fact sheet only)" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-techport",
    name: "NASA TechPort",
    description: "Get the description, status, dates, partners and benefits of a NASA technology development project.",
    category: "science",
    homepage: "https://techport.nasa.gov/help/api",
    baseUrl: "https://techport.nasa.gov",
    ops: [
      {
        path: "/api/projects/{projectId}",
        operationId: "getTechProject",
        summary: "Get one NASA technology project",
        tags: ["technology", "space"],
        params: [
          p("projectId", "integer", 17792, { in: "path", description: "TechPort project id" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-open-science-data",
    name: "NASA Open Science Data Repository",
    description: "Search NASA's space biology and physical science experiments, such as studies of plants, mice and microbes on the International Space Station.",
    category: "science",
    homepage: "https://osdr.nasa.gov/bio/help/api.html",
    baseUrl: "https://osdr.nasa.gov",
    ops: [
      {
        path: "/osdr/data/search",
        operationId: "searchSpaceBiology",
        summary: "Search space biology studies by keyword",
        tags: ["biology", "space"],
        params: [
          p("term", "string", "arabidopsis", { required: true, description: "Search word" }),
          p("size", "integer", 5, { required: true, description: "Number of results" }),
          p("from", "integer", 0, { description: "Results to skip" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-news",
    name: "NASA News and Articles",
    description: "Search and read NASA's news releases and feature articles about missions, discoveries and people.",
    category: "media",
    homepage: "https://www.nasa.gov/news/",
    baseUrl: "https://www.nasa.gov",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "artemis", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/wp-json/wp/v2/posts",
        operationId: "latestArticles",
        summary: "Latest articles with full text",
        tags: ["news"],
        params: [
          p("per_page", "integer", 3, { description: "Number of articles" }),
          p("search", "string", "artemis", { description: "Only articles matching these words" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-science",
    name: "NASA Science Articles",
    description: "Search NASA Science articles on planets, the Sun, Earth, the universe and how scientists study them.",
    category: "media",
    homepage: "https://science.nasa.gov",
    baseUrl: "https://science.nasa.gov",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "europa", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "helioviewer",
    name: "Helioviewer (images of the Sun)",
    description: "Find the image of the Sun taken closest to any date and time by NASA and ESA solar observatories, for lessons on sunspots, flares and the solar cycle.",
    category: "science",
    homepage: "https://api.helioviewer.org/docs/v2/",
    baseUrl: "https://api.helioviewer.org",
    ops: [
      {
        path: "/v2/getClosestImage/",
        operationId: "getClosestSunImage",
        summary: "Find the Sun image closest to a date and time",
        tags: ["sun", "images"],
        params: [
          p("date", "string", "2024-05-10T12:00:00Z", { required: true, description: "UTC date and time, e.g. 2024-05-10T12:00:00Z" }),
          p("sourceId", "integer", 14, { required: true, description: "Instrument id: 14 is SDO AIA 304 (the Sun's chromosphere), 10 is AIA 171, 18 is HMI magnetogram" }),
        ],
      },
    ],
  },
  {
    slug: "us-sdss-skyserver",
    name: "Sloan Digital Sky Survey SkyServer",
    description: "Run queries on the Sloan Digital Sky Survey's catalogue of hundreds of millions of stars and galaxies: positions, brightness and redshift.",
    category: "science",
    homepage: "https://skyserver.sdss.org/dr18/",
    baseUrl: "https://skyserver.sdss.org",
    ops: [
      {
        path: "/dr18/SkyServerWS/SearchTools/SqlSearch",
        operationId: "querySky",
        summary: "Run a SQL query on the sky catalogue",
        tags: ["astronomy"],
        params: [
          p("cmd", "string", "select top 5 objid,ra,dec,u,g,r from star where r<12", { required: true, description: "SQL query; always use 'select top N' to limit rows. Useful tables: star, galaxy, specobj" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  {
    slug: "us-noaa-natural-hazards",
    name: "NOAA Natural Hazards Database (historical tsunamis, earthquakes, volcanoes)",
    description: "NOAA's global historical database of significant earthquakes, tsunamis and volcanoes going back thousands of years, with dates, places, sizes and deaths.",
    category: "science",
    homepage: "https://www.ngdc.noaa.gov/hazel/view/swagger",
    baseUrl: "https://www.ngdc.noaa.gov",
    ops: [
      {
        path: "/hazel/hazard-service/api/v1/earthquakes",
        operationId: "listHistoricalEarthquakes",
        summary: "Significant historical earthquakes by year and country",
        tags: ["earthquakes", "history"],
        params: [
          p("minYear", "integer", 1906, { required: true, description: "First year" }),
          p("maxYear", "integer", 1906, { required: true, description: "Last year" }),
          p("country", "string", "USA", { description: "Country name in capitals" }),
        ],
      },
      {
        path: "/hazel/hazard-service/api/v1/tsunamis/events",
        operationId: "listHistoricalTsunamis",
        summary: "Historical tsunami events by year",
        tags: ["tsunamis", "history"],
        params: [
          p("minYear", "integer", 2010, { required: true, description: "First year" }),
          p("maxYear", "integer", 2011, { required: true, description: "Last year" }),
          p("country", "string", "JAPAN", { description: "Country name in capitals" }),
        ],
      },
      {
        path: "/hazel/hazard-service/api/v1/volcanoes",
        operationId: "listVolcanoes",
        summary: "Volcanoes of a country",
        tags: ["volcanoes"],
        params: [
          p("country", "string", "United States", { required: true, description: "Country name" }),
          p("itemsPerPage", "integer", 5, { required: true, description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-usgs-invasive-aquatic-species",
    name: "USGS Nonindigenous Aquatic Species",
    description: "Look up non-native water plants and animals in the United States, such as zebra mussels and Asian carp, in the US Geological Survey's database.",
    category: "science",
    homepage: "https://nas.er.usgs.gov/api/documentation.aspx",
    baseUrl: "https://nas.er.usgs.gov",
    ops: [
      {
        path: "/api/v2/species/search",
        operationId: "searchInvasiveSpecies",
        summary: "Search non-native aquatic species by genus or common name",
        tags: ["biodiversity", "invasive-species"],
        params: [
          p("genus", "string", "Dreissena", { required: true, description: "Genus name (example: Dreissena, the zebra and quagga mussels)" }),
          p("species", "string", "polymorpha", { description: "Species name" }),
        ],
      },
    ],
  },
  {
    slug: "us-fws-endangered-species",
    name: "US Fish and Wildlife Service Endangered Species (ECOS)",
    description: "The official US list of threatened and endangered species, with common and scientific names and listing status.",
    category: "science",
    homepage: "https://ecos.fws.gov/ecp/services",
    baseUrl: "https://ecos.fws.gov",
    ops: [
      {
        path: "/ecp/pullreports/catalog/species/report/species",
        operationId: "listListedSpecies",
        summary: "List species on the US endangered species list",
        tags: ["biodiversity", "conservation"],
        params: [
          p("format", "string", "json", { required: true, description: "Always json" }),
          p("limit", "integer", 5, { description: "Maximum number of species" }),
        ],
      },
    ],
  },
  {
    slug: "us-neon-ecology",
    name: "NEON (National Ecological Observatory Network)",
    description: "Details of the US National Science Foundation's 81 ecological field sites and the open data products they collect, from bird counts to soil temperature.",
    category: "science",
    homepage: "https://data.neonscience.org/data-api/",
    baseUrl: "https://data.neonscience.org",
    ops: [
      {
        path: "/api/v0/products/{productCode}",
        operationId: "getNeonProduct",
        summary: "Describe a NEON data product and where it is collected",
        tags: ["ecology"],
        params: [
          p("productCode", "string", "DP1.10003.001", { in: "path", description: "Product code (example: breeding landbird point counts)" }),
        ],
      },
      {
        path: "/api/v0/sites/{siteCode}",
        operationId: "getNeonSite",
        summary: "Describe a NEON field site and its available data",
        tags: ["ecology"],
        params: [
          p("siteCode", "string", "ABBY", { in: "path", description: "Four-letter site code, e.g. ABBY, HARV, YELL" }),
        ],
      },
    ],
  },
  {
    slug: "us-fcc-census-area",
    name: "FCC Area API (US county and census block for a point)",
    description: "Find the US state, county and census block for any latitude and longitude, from the Federal Communications Commission.",
    category: "places",
    homepage: "https://geo.fcc.gov/api/census/",
    baseUrl: "https://geo.fcc.gov",
    ops: [
      {
        path: "/api/census/area",
        operationId: "findCountyForPoint",
        summary: "State, county and census block containing a point",
        tags: ["geography", "us"],
        params: [
          p("lat", "number", 38.9, { required: true, description: "Latitude" }),
          p("lon", "number", -77.03, { required: true, description: "Longitude" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  // ---------- NOAA, USGS and other US science agencies ----------
  {
    slug: "global-biotic-interactions",
    name: "Global Biotic Interactions (GloBI)",
    description: "Find out what a species eats, what eats it, and what it pollinates or parasitises, from published records of interactions between species.",
    category: "science",
    homepage: "https://www.globalbioticinteractions.org",
    baseUrl: "https://api.globalbioticinteractions.org",
    ops: [
      {
        path: "/taxon/{taxon}/{interaction}",
        operationId: "getSpeciesInteractions",
        summary: "What a species eats, or what eats it",
        tags: ["biodiversity", "food-webs"],
        params: [
          p("taxon", "string", "Danaus plexippus", { in: "path", description: "Scientific name (example: monarch butterfly)" }),
          p("interaction", "string", "eats", { in: "path", description: "eats, eatenBy, preysOn, preyedUponBy, pollinates, pollinatedBy, parasiteOf or hasParasite" }),
          p("type", "string", "json", { required: true, description: "Always json" }),
          p("limit", "integer", 5, { description: "Maximum number of rows" }),
        ],
      },
    ],
  },
  {
    slug: "encyclopedia-of-life",
    name: "Encyclopedia of Life",
    description: "Search the Smithsonian-hosted Encyclopedia of Life for any animal, plant or fungus and get its page id and names.",
    category: "science",
    homepage: "https://eol.org/docs/what-is-eol/classic-apis",
    baseUrl: "https://eol.org",
    ops: [
      {
        path: "/api/search/1.0.json",
        operationId: "searchSpecies",
        summary: "Search species pages by name",
        tags: ["biodiversity"],
        params: [
          p("q", "string", "monarch butterfly", { required: true, description: "Common or scientific name" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-the74-education-news",
    name: "The 74 (US education news)",
    description: "Search and read news and analysis about US schools, teachers, policy and education research from The 74.",
    category: "media",
    homepage: "https://www.the74million.org",
    baseUrl: "https://www.the74million.org",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "tutoring", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/wp-json/wp/v2/posts",
        operationId: "latestArticles",
        summary: "Latest articles with full text",
        tags: ["news"],
        params: [
          p("per_page", "integer", 3, { description: "Number of articles" }),
          p("search", "string", "tutoring", { description: "Only articles matching these words" }),
        ],
      },
    ],
  },
  {
    slug: "us-time-for-kids",
    name: "TIME for Kids",
    description: "Search TIME for Kids, a news magazine written for US school children, for age-appropriate articles on current events.",
    category: "media",
    homepage: "https://www.timeforkids.com",
    baseUrl: "https://www.timeforkids.com",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "space", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "sg-nusmods",
    name: "NUSMods (National University of Singapore modules)",
    description: "Get the details of any National University of Singapore module: description, credits, prerequisites, workload and timetable.",
    category: "education",
    homepage: "https://api.nusmods.com/v2/",
    baseUrl: "https://api.nusmods.com",
    ops: [
      {
        path: "/v2/{acadYear}/modules/{moduleFile}",
        operationId: "getNusModule",
        summary: "Get one module for an academic year",
        tags: ["courses"],
        params: [
          p("acadYear", "string", "2024-2025", { in: "path", description: "Academic year, e.g. 2024-2025" }),
          p("moduleFile", "string", "CS1010.json", { in: "path", description: "Module code followed by .json" }),
        ],
      },
    ],
  },
  {
    slug: "de-tum-nat-courses",
    name: "TUM School of Natural Sciences Course API",
    description: "Search the courses of the Technical University of Munich, with titles in German and English, weekly hours, type and semester.",
    category: "education",
    homepage: "https://api.srv.nat.tum.de/docs",
    baseUrl: "https://api.srv.nat.tum.de",
    ops: [
      {
        path: "/api/v1/course",
        operationId: "listTumCourses",
        summary: "List or search TUM courses",
        tags: ["courses"],
        params: [
          p("limit", "integer", 5, { description: "Results per page" }),
          p("offset", "integer", 0, { description: "Results to skip" }),
          p("q", "string", "quantum", { description: "Search words" }),
        ],
      },
    ],
  },
  {
    slug: "ca-ubc-grades",
    name: "UBC Grades (University of British Columbia)",
    description: "See the grade distribution, average and instructor for any University of British Columbia course section in a past session.",
    category: "education",
    homepage: "https://ubcgrades.com/api-reference/v3",
    baseUrl: "https://ubcgrades.com",
    ops: [
      {
        path: "/api/v3/grades/UBCV/2022W/{subject}/{course}",
        operationId: "getUbcCourseGrades",
        summary: "Grade distributions for a course at UBC Vancouver in the 2022 winter session",
        tags: ["courses", "grades"],
        params: [
          p("subject", "string", "CPSC", { in: "path", description: "Subject code" }),
          p("course", "string", "110", { in: "path", description: "Course number" }),
        ],
      },
    ],
  },
  {
    slug: "fi-studyinfo-konfo",
    name: "Studyinfo Finland (Opintopolku course search)",
    description: "Search every study programme offered in Finland, from vocational courses to university degrees, in Finland's official study portal.",
    category: "education",
    homepage: "https://opintopolku.fi/konfo/en/",
    baseUrl: "https://opintopolku.fi",
    ops: [
      {
        path: "/konfo-backend/search/koulutukset",
        operationId: "searchFinnishProgrammes",
        summary: "Search Finnish study programmes by keyword",
        tags: ["courses", "finland"],
        params: [
          p("keyword", "string", "mathematics", { required: true, description: "Search words" }),
          p("size", "integer", 5, { required: true, description: "Results per page" }),
          p("lng", "string", "en", { required: true, description: "Language: fi, sv or en" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "oersi-open-resources",
    name: "OERSI (Open Educational Resources Search Index)",
    description: "Search over 100,000 free, openly licensed teaching materials for higher education, with subject, licence, language and links.",
    category: "education",
    homepage: "https://oersi.org",
    baseUrl: "https://oersi.org",
    ops: [
      {
        path: "/resources/api/search/oer_data/_search",
        operationId: "searchOpenResources",
        summary: "Search open educational resources by keyword",
        tags: ["oer"],
        params: [
          p("q", "string", "linear algebra", { required: true, description: "Search words" }),
          p("size", "integer", 5, { required: true, description: "Number of results" }),
          p("from", "integer", 0, { description: "Results to skip" }),
        ],
      },
    ],
  },
  {
    slug: "de-lobid",
    name: "lobid (German library catalogue and authority files)",
    description: "Search the catalogue of German-speaking libraries and the German national authority file of people, places and subjects.",
    category: "education",
    homepage: "https://lobid.org",
    baseUrl: "https://lobid.org",
    ops: [
      {
        path: "/resources/search",
        operationId: "searchGermanCatalogue",
        summary: "Search books and media in German libraries",
        tags: ["library"],
        params: [
          p("q", "string", "Goethe Faust", { required: true, description: "Search words" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
          p("size", "integer", 5, { required: true, description: "Number of results" }),
        ],
      },
      {
        path: "/gnd/search",
        operationId: "searchGermanAuthorities",
        summary: "Search people, organisations, places and subjects in the authority file",
        tags: ["library", "authority"],
        params: [
          p("q", "string", "Hannah Arendt", { required: true, description: "Search words" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
          p("size", "integer", 3, { required: true, description: "Number of results" }),
        ],
      },
    ],
  },
  {
    slug: "no-national-library",
    name: "National Library of Norway Catalogue",
    description: "Search millions of digitised books, newspapers, photographs and maps in the National Library of Norway.",
    category: "education",
    homepage: "https://api.nb.no/catalog/v1/",
    baseUrl: "https://api.nb.no",
    ops: [
      {
        path: "/catalog/v1/items",
        operationId: "searchNorwegianLibrary",
        summary: "Search the library's items by keyword",
        tags: ["library"],
        params: [
          p("q", "string", "ibsen", { required: true, description: "Search words" }),
          p("size", "integer", 5, { required: true, description: "Number of results" }),
          p("page", "integer", 0, { description: "Page number, starting at 0" }),
        ],
      },
    ],
  },
  {
    slug: "pl-national-library",
    name: "National Library of Poland Catalogue",
    description: "Search the Polish national bibliography by title or author and get full bibliographic records.",
    category: "education",
    homepage: "https://data.bn.org.pl",
    baseUrl: "https://data.bn.org.pl",
    ops: [
      {
        path: "/api/institutions/bibs.json",
        operationId: "searchPolishLibrary",
        summary: "Search bibliographic records",
        tags: ["library"],
        params: [
          p("title", "string", "pan tadeusz", { required: true, description: "Words from the title" }),
          p("limit", "integer", 5, { description: "Maximum number of records" }),
          p("author", "string", "Mickiewicz", { description: "Author name" }),
        ],
      },
    ],
  },
  {
    slug: "se-libris",
    name: "LIBRIS (Swedish national library catalogue)",
    description: "Search the joint catalogue of Swedish research and public libraries for books and other media.",
    category: "education",
    homepage: "https://libris.kb.se/help/xsearch_eng.jsp",
    baseUrl: "https://libris.kb.se",
    ops: [
      {
        path: "/xsearch",
        operationId: "searchLibris",
        summary: "Search the Swedish library catalogue",
        tags: ["library"],
        params: [
          p("query", "string", "strindberg", { required: true, description: "Search words" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
          p("n", "integer", 5, { required: true, description: "Number of results" }),
          p("start", "integer", 1, { description: "First result to return" }),
        ],
      },
    ],
  },
  {
    slug: "dk-smk-open",
    name: "SMK Open (National Gallery of Denmark)",
    description: "Search the National Gallery of Denmark's artworks, many with free public-domain images, by artist, title or subject.",
    category: "media",
    homepage: "https://www.smk.dk/en/article/smk-api/",
    baseUrl: "https://api.smk.dk",
    ops: [
      {
        path: "/api/v1/art/search/",
        operationId: "searchSmkArt",
        summary: "Search artworks by keyword",
        tags: ["art", "museum"],
        params: [
          p("keys", "string", "hammershoi", { required: true, description: "Search words" }),
          p("offset", "integer", 0, { required: true, description: "Results to skip" }),
          p("rows", "integer", 5, { description: "Number of results" }),
        ],
      },
    ],
  },
  {
    slug: "se-kulturarvsdata",
    name: "K-samsok (Swedish cultural heritage)",
    description: "Search millions of objects, photographs and historic sites from Swedish museums and heritage bodies.",
    category: "media",
    homepage: "https://www.raa.se/hitta-information/k-samsok/",
    baseUrl: "https://kulturarvsdata.se",
    ops: [
      {
        path: "/ksamsok/api",
        operationId: "searchSwedishHeritage",
        summary: "Search heritage objects",
        tags: ["heritage", "museum"],
        params: [
          p("method", "string", "search", { required: true, description: "Always search" }),
          p("query", "string", "text=yxa", { required: true, description: "Query in the form text=WORD (yxa means axe)" }),
          p("hitsPerPage", "integer", 5, { required: true, description: "Results per page" }),
          p("startRecord", "integer", 1, { description: "First result" }),
        ],
      },
    ],
  },
  {
    slug: "pleiades-ancient-places",
    name: "Pleiades (gazetteer of ancient places)",
    description: "Get the names, location, time periods and references for places of the ancient Greek, Roman and Near Eastern world.",
    category: "education",
    homepage: "https://pleiades.stoa.org/help/api",
    baseUrl: "https://pleiades.stoa.org",
    ops: [
      {
        path: "/places/{id}/json",
        operationId: "getAncientPlace",
        summary: "Get one ancient place",
        tags: ["history", "places"],
        params: [
          p("id", "integer", 423025, { in: "path", description: "Pleiades place id (example: Rome)" }),
        ],
      },
    ],
  },
  // ---------- US education and children's news ----------
  {
    slug: "dracor-drama-corpora",
    name: "DraCor (drama corpora)",
    description: "Explore plays as data: lists of plays in Shakespeare, German, French, Russian and other corpora, with characters, and network statistics for each play.",
    category: "education",
    homepage: "https://dracor.org/doc/api",
    baseUrl: "https://dracor.org",
    ops: [
      {
        path: "/api/v1/corpora/{corpus}/plays/{play}/metrics",
        operationId: "getPlayMetrics",
        summary: "Character network statistics for a play",
        tags: ["drama", "literature"],
        params: [
          p("corpus", "string", "shake", { in: "path", description: "Corpus name, e.g. shake (Shakespeare), ger, fre, rus" }),
          p("play", "string", "hamlet", { in: "path", description: "Play name" }),
        ],
      },
      {
        path: "/api/v1/corpora/{corpus}/plays/{play}/characters",
        operationId: "getPlayCharacters",
        summary: "Characters of a play with how much each speaks",
        tags: ["drama", "literature"],
        params: [
          p("corpus", "string", "shake", { in: "path", description: "Corpus name" }),
          p("play", "string", "hamlet", { in: "path", description: "Play name" }),
        ],
      },
    ],
  },
  {
    slug: "de-dwds",
    name: "DWDS (Digital Dictionary of the German Language)",
    description: "Check German words in the DWDS dictionary: part of speech and dictionary link, and how common a word is.",
    category: "text",
    homepage: "https://www.dwds.de/d/api",
    baseUrl: "https://www.dwds.de",
    ops: [
      {
        path: "/api/wb/snippet",
        operationId: "lookupGermanWord",
        summary: "Part of speech and dictionary entry link for a German word",
        tags: ["dictionary", "german"],
        params: [
          p("q", "string", "Haus", { required: true, description: "German word" }),
        ],
      },
      {
        path: "/api/frequency/",
        operationId: "getGermanWordFrequency",
        summary: "How common a German word is (scale 0 to 6)",
        tags: ["frequency", "german"],
        params: [
          p("q", "string", "Haus", { required: true, description: "German word" }),
        ],
      },
    ],
  },
  // ---------- University course catalogues outside the US ----------
  {
    slug: "no-ordbokene",
    name: "Ordbokene (official Norwegian dictionaries)",
    description: "Look up words in the official Bokmal and Nynorsk dictionaries of Norwegian, with definitions and inflection.",
    category: "text",
    homepage: "https://ordbokene.no",
    baseUrl: "https://ord.uib.no",
    ops: [
      {
        path: "/api/articles",
        operationId: "findNorwegianEntries",
        summary: "Find dictionary entry ids for a word",
        tags: ["dictionary", "norwegian"],
        params: [
          p("w", "string", "skole", { required: true, description: "Norwegian word" }),
          p("dict", "string", "bm,nn", { required: true, description: "Dictionaries: bm (Bokmal), nn (Nynorsk) or both" }),
          p("scope", "string", "e", { required: true, description: "e for exact headword match, f for full text" }),
        ],
      },
      {
        path: "/{dict}/article/{articleFile}",
        operationId: "getNorwegianEntry",
        summary: "Get a dictionary entry with definitions and inflection",
        tags: ["dictionary", "norwegian"],
        params: [
          p("dict", "string", "bm", { in: "path", description: "bm or nn" }),
          p("articleFile", "string", "53308.json", { in: "path", description: "Entry id from findNorwegianEntries followed by .json" }),
        ],
      },
    ],
  },
  {
    slug: "ee-sonapi",
    name: "Sonapi (Estonian dictionary)",
    description: "Look up an Estonian word and get its forms, meanings, part of speech and examples.",
    category: "text",
    homepage: "https://sonapi.ee",
    baseUrl: "https://api.sonapi.ee",
    ops: [
      {
        path: "/v2/{word}",
        operationId: "lookupEstonianWord",
        summary: "Look up an Estonian word",
        tags: ["dictionary", "estonian"],
        params: [
          p("word", "string", "kool", { in: "path", description: "Estonian word (kool means school)" }),
        ],
      },
    ],
  },
  {
    slug: "is-bin-inflections",
    name: "BIN (Icelandic inflections)",
    description: "Get the full inflection tables of Icelandic words from the Database of Icelandic Morphology.",
    category: "text",
    homepage: "https://bin.arnastofnun.is/api/",
    baseUrl: "https://bin.arnastofnun.is",
    ops: [
      {
        path: "/api/ord/{word}",
        operationId: "getIcelandicInflection",
        summary: "Inflection of an Icelandic word",
        tags: ["inflection", "icelandic"],
        params: [
          p("word", "string", "hestur", { in: "path", description: "Icelandic headword (hestur means horse)" }),
        ],
      },
    ],
  },
  {
    slug: "latin-wordnet",
    name: "Latin WordNet",
    description: "Look up Latin words: principal parts, part of speech, pronunciation and morphology.",
    category: "text",
    homepage: "https://latinwordnet.exeter.ac.uk",
    baseUrl: "https://latinwordnet.exeter.ac.uk",
    ops: [
      {
        path: "/api/lemmas/{lemma}/{pos}/",
        operationId: "lookupLatinLemma",
        summary: "Look up a Latin lemma",
        tags: ["dictionary", "latin"],
        params: [
          p("lemma", "string", "amo", { in: "path", description: "Latin dictionary form" }),
          p("pos", "string", "v", { in: "path", description: "Part of speech: n, v, a (adjective) or r (adverb)" }),
        ],
      },
    ],
  },
  {
    slug: "tw-moedict",
    name: "Moedict (Taiwan Ministry of Education Chinese dictionary)",
    description: "Look up a Chinese character or word and get pronunciation in Zhuyin and Pinyin, definitions, radical and stroke count.",
    category: "text",
    homepage: "https://github.com/g0v/moedict-webkit",
    baseUrl: "https://www.moedict.tw",
    ops: [
      {
        path: "/uni/{word}",
        operationId: "lookupChineseWord",
        summary: "Look up a Chinese character or word",
        tags: ["dictionary", "chinese"],
        params: [
          p("word", "string", "萌", { in: "path", description: "Chinese character or word in traditional script" }),
        ],
      },
    ],
  },
  // ---------- National library catalogues ----------
  {
    slug: "glottolog",
    name: "Glottolog (catalogue of the world's languages)",
    description: "Get the classification, location, family and identifiers of any of the world's languages and dialects.",
    category: "text",
    homepage: "https://glottolog.org",
    baseUrl: "https://glottolog.org",
    ops: [
      {
        path: "/resource/languoid/id/{idFile}",
        operationId: "getLanguage",
        summary: "Get a language or family by Glottolog code",
        tags: ["languages"],
        params: [
          p("idFile", "string", "stan1293.json", { in: "path", description: "Glottolog code followed by .json (example: stan1293 is English)" }),
        ],
      },
    ],
  },
  {
    slug: "hebcal",
    name: "Hebcal (Jewish calendar)",
    description: "Jewish holidays and Hebrew dates for any year, for planning school calendars and religious-education lessons.",
    category: "data",
    homepage: "https://www.hebcal.com/home/developer-apis",
    baseUrl: "https://www.hebcal.com",
    ops: [
      {
        path: "/hebcal",
        operationId: "getJewishHolidays",
        summary: "Jewish holidays in a year",
        tags: ["calendar", "holidays"],
        params: [
          p("v", "integer", 1, { required: true, description: "Always 1" }),
          p("cfg", "string", "json", { required: true, description: "Always json" }),
          p("maj", "string", "on", { required: true, description: "on to include major holidays" }),
          p("year", "integer", 2026, { required: true, description: "Gregorian year" }),
          p("min", "string", "on", { description: "on to include minor holidays" }),
        ],
      },
      {
        path: "/converter",
        operationId: "convertHebrewDate",
        summary: "Convert a Gregorian date to a Hebrew date",
        tags: ["calendar"],
        params: [
          p("cfg", "string", "json", { required: true, description: "Always json" }),
          p("date", "string", "2026-12-05", { required: true, description: "Gregorian date as YYYY-MM-DD" }),
          p("g2h", "integer", 1, { required: true, description: "Always 1" }),
        ],
      },
    ],
  },
  {
    slug: "obis-ocean-biodiversity",
    name: "OBIS (Ocean Biodiversity Information System)",
    description: "Find where marine species have been recorded around the world, with dates, depths and coordinates.",
    category: "science",
    homepage: "https://api.obis.org",
    baseUrl: "https://api.obis.org",
    ops: [
      {
        path: "/v3/occurrence",
        operationId: "findMarineRecords",
        summary: "Records of a marine species",
        tags: ["biodiversity", "ocean"],
        params: [
          p("scientificname", "string", "Delphinus delphis", { required: true, description: "Scientific name (example: common dolphin)" }),
          p("size", "integer", 5, { required: true, description: "Number of records" }),
        ],
      },
    ],
  },
  {
    slug: "au-atlas-of-living-australia",
    name: "Atlas of Living Australia",
    description: "Search Australia's national biodiversity database for any species by common or scientific name.",
    category: "science",
    homepage: "https://docs.ala.org.au",
    baseUrl: "https://api.ala.org.au",
    ops: [
      {
        path: "/species/search",
        operationId: "searchAustralianSpecies",
        summary: "Search Australian species",
        tags: ["biodiversity", "australia"],
        params: [
          p("q", "string", "koala", { required: true, description: "Common or scientific name" }),
          p("pageSize", "integer", 5, { required: true, description: "Number of results" }),
        ],
      },
    ],
  },
  // ---------- Museums, archives and heritage outside the US ----------
  {
    slug: "ensembl-rest",
    name: "Ensembl Genomes",
    description: "Look up a gene in humans or other species and get its location, type and description.",
    category: "science",
    homepage: "https://rest.ensembl.org",
    baseUrl: "https://rest.ensembl.org",
    ops: [
      {
        path: "/lookup/symbol/{species}/{symbol}",
        operationId: "lookupGene",
        summary: "Look up a gene by its symbol",
        tags: ["genetics"],
        params: [
          p("species", "string", "homo_sapiens", { in: "path", description: "Species name with underscore" }),
          p("symbol", "string", "BRCA2", { in: "path", description: "Gene symbol" }),
        ],
      },
    ],
  },
  {
    slug: "ie-met-eireann",
    name: "Met Eireann Observations (Ireland)",
    description: "Today's hourly weather observations at Irish weather stations: temperature, wind, humidity, rainfall and pressure.",
    category: "weather",
    homepage: "https://data.gov.ie/organization/meteireann",
    baseUrl: "https://prodapi.metweb.ie",
    ops: [
      {
        path: "/observations/{station}/today",
        operationId: "getIrishObservations",
        summary: "Today's hourly observations at a station",
        tags: ["weather", "ireland"],
        params: [
          p("station", "string", "dublin", { in: "path", description: "Station name, e.g. dublin, cork, shannon, belmullet" }),
        ],
      },
    ],
  },
  {
    slug: "jp-jma",
    name: "Japan Meteorological Agency",
    description: "Recent earthquakes felt in Japan and the official weather outlook for Japanese prefectures.",
    category: "weather",
    homepage: "https://www.jma.go.jp/jma/indexe.html",
    baseUrl: "https://www.jma.go.jp",
    ops: [
      {
        path: "/bosai/quake/data/list.json",
        operationId: "listJapanEarthquakes",
        summary: "Recent earthquakes in Japan with magnitude and intensity",
        tags: ["earthquakes", "japan"],
        params: [],
      },
      {
        path: "/bosai/forecast/data/overview_forecast/{areaFile}",
        operationId: "getJapanForecastOverview",
        summary: "Weather outlook for a prefecture (in Japanese)",
        tags: ["weather", "japan"],
        params: [
          p("areaFile", "string", "130000.json", { in: "path", description: "Area code followed by .json (130000 is Tokyo)" }),
        ],
      },
    ],
  },
  {
    slug: "sg-nea-realtime-weather",
    name: "Singapore Real-time Weather",
    description: "Live air temperature readings from weather stations across Singapore.",
    category: "weather",
    homepage: "https://data.gov.sg/datasets?topics=environment",
    baseUrl: "https://api-open.data.gov.sg",
    ops: [
      {
        path: "/v2/real-time/api/air-temperature",
        operationId: "getSingaporeTemperature",
        summary: "Latest air temperature at every station",
        tags: ["weather", "singapore"],
        params: [],
      },
    ],
  },
  // ---------- Language-learning reference for more languages ----------
  {
    slug: "iss-people-in-space",
    name: "People in Space",
    description: "Who is in space right now: names, agencies, spacecraft, days in space and the current ISS expedition.",
    category: "science",
    homepage: "https://github.com/corquaid/international-space-station-APIs",
    baseUrl: "https://corquaid.github.io",
    ops: [
      {
        path: "/international-space-station-APIs/JSON/people-in-space.json",
        operationId: "listPeopleInSpace",
        summary: "People currently in space",
        tags: ["space"],
        params: [],
      },
    ],
  },
  {
    slug: "tle-satellites",
    name: "TLE API (satellite orbits)",
    description: "Get the current orbital elements of any satellite, such as the International Space Station, for tracking and orbit lessons.",
    category: "science",
    homepage: "https://tle.ivanstanojevic.me",
    baseUrl: "https://tle.ivanstanojevic.me",
    ops: [
      {
        path: "/api/tle/{id}",
        operationId: "getSatelliteOrbit",
        summary: "Orbital elements for a satellite",
        tags: ["space", "satellites"],
        params: [
          p("id", "integer", 25544, { in: "path", description: "NORAD catalogue number (25544 is the ISS)" }),
        ],
      },
    ],
  },
  {
    slug: "uk-parliament-petitions",
    name: "UK Parliament Petitions",
    description: "Petitions to the UK Parliament with signature counts, government responses and debate dates.",
    category: "government",
    homepage: "https://petition.parliament.uk/help",
    baseUrl: "https://petition.parliament.uk",
    ops: [
      {
        path: "/petitions.json",
        operationId: "listPetitions",
        summary: "List petitions by state",
        tags: ["petitions", "civics"],
        params: [
          p("state", "string", "open", { required: true, description: "open, closed, debated, awaiting_response or with_response" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "uk-democracy-club-elections",
    name: "Democracy Club Elections (UK)",
    description: "Every UK election by date and type, from parish councils to general elections.",
    category: "government",
    homepage: "https://elections.democracyclub.org.uk/api/",
    baseUrl: "https://elections.democracyclub.org.uk",
    ops: [
      {
        path: "/api/elections/",
        operationId: "listUkElections",
        summary: "List UK elections",
        tags: ["elections", "civics"],
        params: [
          p("limit", "integer", 5, { description: "Number of results" }),
          p("offset", "integer", 0, { description: "Results to skip" }),
          p("current", "boolean", true, { description: "Only current and upcoming elections" }),
        ],
      },
    ],
  },
  {
    slug: "open-opus",
    name: "Open Opus (classical composers and works)",
    description: "Find classical composers by name or period and list their works by genre.",
    category: "media",
    homepage: "https://openopus.org",
    baseUrl: "https://api.openopus.org",
    ops: [
      {
        path: "/composer/list/search/{nameFile}",
        operationId: "searchComposers",
        summary: "Search composers by name",
        tags: ["music", "classical"],
        params: [
          p("nameFile", "string", "bach.json", { in: "path", description: "Part of the name followed by .json" }),
        ],
      },
      {
        path: "/work/list/composer/{composerId}/genre/{genreFile}",
        operationId: "listComposerWorks",
        summary: "List a composer's works in a genre",
        tags: ["music", "classical"],
        params: [
          p("composerId", "integer", 87, { in: "path", description: "Composer id from searchComposers (87 is J.S. Bach)" }),
          p("genreFile", "string", "Keyboard.json", { in: "path", description: "Genre followed by .json: Keyboard.json, Orchestral.json, Chamber.json, Vocal.json, Stage.json or all.json" }),
        ],
      },
    ],
  },
  {
    slug: "the-session",
    name: "The Session (traditional Irish tunes)",
    description: "Search thousands of traditional Irish jigs, reels and other tunes, with type, key and sheet-music notation.",
    category: "media",
    homepage: "https://thesession.org/api",
    baseUrl: "https://thesession.org",
    ops: [
      {
        path: "/tunes/search",
        operationId: "searchTunes",
        summary: "Search tunes by name",
        tags: ["music", "folk"],
        params: [
          p("q", "string", "kesh", { required: true, description: "Tune name" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
          p("perpage", "integer", 5, { description: "Results per page" }),
        ],
      },
      {
        path: "/tunes/{id}",
        operationId: "getTune",
        summary: "Get a tune with its settings in ABC notation",
        tags: ["music", "folk"],
        params: [
          p("id", "integer", 55, { in: "path", description: "Tune id from searchTunes" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  {
    slug: "rism-online",
    name: "RISM Online (music manuscripts and prints)",
    description: "Search over a million historical music manuscripts and printed scores held in libraries worldwide.",
    category: "media",
    homepage: "https://rism.online",
    baseUrl: "https://rism.online",
    ops: [
      {
        path: "/search",
        operationId: "searchMusicSources",
        summary: "Search music sources by keyword",
        tags: ["music", "manuscripts"],
        params: [
          p("q", "string", "bach cantata", { required: true, description: "Search words" }),
          p("rows", "integer", 20, { required: true, description: "Results per page: 20, 40 or 100" }),
        ],
      },
    ],
  },
  {
    slug: "de-mehr-schulferien",
    name: "mehr-schulferien.de (German school holidays)",
    description: "School holiday and public holiday dates for every German federal state.",
    category: "data",
    homepage: "https://www.mehr-schulferien.de/developers",
    baseUrl: "https://www.mehr-schulferien.de",
    ops: [
      {
        path: "/api/v2.1/federal-states/{state}/periods",
        operationId: "getGermanSchoolHolidays",
        summary: "School and public holidays for a federal state between two dates",
        tags: ["school-holidays", "germany"],
        params: [
          p("state", "string", "berlin", { in: "path", description: "Federal state name in lower case, e.g. berlin, bayern, hessen" }),
          p("start_date", "string", "2026-01-01", { required: true, description: "Start date" }),
          p("end_date", "string", "2026-12-31", { required: true, description: "End date" }),
        ],
      },
    ],
  },
  // ---------- Science, weather and space outside the US ----------
  {
    slug: "de-schulferien-api",
    name: "Schulferien API (German school holidays by year)",
    description: "German school holiday periods for a year and federal state.",
    category: "data",
    homepage: "https://schulferien-api.de",
    baseUrl: "https://schulferien-api.de",
    ops: [
      {
        path: "/api/v1/{year}/{state}",
        operationId: "getSchoolHolidaysByYear",
        summary: "School holidays for a year and state",
        tags: ["school-holidays", "germany"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
          p("state", "string", "BY", { in: "path", description: "Two-letter state code, e.g. BY, BE, NW" }),
        ],
      },
    ],
  },
  {
    slug: "us-alabama-archives",
    name: "Alabama Department of Archives and History Digital Collections",
    description: "Search Alabama's state archives: photographs, letters, maps and records, including rich civil-rights-era and Civil War material.",
    category: "education",
    homepage: "https://digital.archives.alabama.gov",
    baseUrl: "https://digital.archives.alabama.gov",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchAlabamaArchives",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "montgomery bus boycott", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-georgia-archives-vault",
    name: "Georgia Archives Virtual Vault",
    description: "Search historic Georgia photographs, maps, land records and government documents held by the Georgia state archives.",
    category: "education",
    homepage: "https://vault.georgiaarchives.org",
    baseUrl: "https://vault.georgiaarchives.org",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchGeorgiaArchives",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "school", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-oklahoma-digital-prairie",
    name: "Oklahoma Digital Prairie",
    description: "Search the Oklahoma Department of Libraries' digital collections of state documents, photographs, newspapers and maps.",
    category: "education",
    homepage: "https://digitalprairie.ok.gov",
    baseUrl: "https://digitalprairie.ok.gov",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchOklahomaCollections",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "dust bowl", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-hennepin-county-library",
    name: "Hennepin County Library Digital Collections (Minneapolis)",
    description: "Search historical photographs, yearbooks, maps and documents on Minneapolis and Hennepin County, Minnesota.",
    category: "education",
    homepage: "https://digitalcollections.hclib.org",
    baseUrl: "https://digitalcollections.hclib.org",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchHennepinCollections",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "school", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-temple-digital-collections",
    name: "Temple University Libraries Digital Collections (Philadelphia)",
    description: "Search Temple University's digitised photographs, newspapers and archives on Philadelphia history, including the Blockson Afro-American Collection.",
    category: "education",
    homepage: "https://digital.library.temple.edu",
    baseUrl: "https://digital.library.temple.edu",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchTempleCollections",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "school", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-south-carolina-digital-collections",
    name: "University of South Carolina Digital Collections",
    description: "Search the University of South Carolina's digitised photographs, maps, manuscripts and newspapers on South Carolina and the American South.",
    category: "education",
    homepage: "https://digital.tcl.sc.edu",
    baseUrl: "https://digital.tcl.sc.edu",
    ops: [
      {
        path: "/digital/api/search/searchterm/{term}/maxRecords/{maxRecords}",
        operationId: "searchSouthCarolinaCollections",
        summary: "Search the digital collections by keyword",
        tags: ["archives", "history"],
        params: [
          p("term", "string", "reconstruction", { in: "path", description: "Search word or phrase" }),
          p("maxRecords", "integer", 5, { in: "path", description: "Maximum number of records to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-brown-digital-repository",
    name: "Brown Digital Repository",
    description: "Search Brown University Library's digital repository of historical prints, manuscripts, photographs, theses and Lincoln-related collections.",
    category: "education",
    homepage: "https://repository.library.brown.edu/studio/api-docs/",
    baseUrl: "https://repository.library.brown.edu",
    ops: [
      {
        path: "/api/search/",
        operationId: "searchBrownRepository",
        summary: "Search the repository by keyword",
        tags: ["archives", "search"],
        params: [
          p("q", "string", "lincoln", { required: true, description: "Search words" }),
          p("rows", "integer", 5, { description: "Number of results" }),
          p("start", "integer", 0, { description: "Results to skip" }),
        ],
      },
    ],
  },
  // ---------- Civics outside the US ----------
  {
    slug: "us-ucla-digital-library",
    name: "UCLA Library Digital Collections",
    description: "Search UCLA Library's digitised photographs, manuscripts, maps and posters, including the Los Angeles Times photographic archive.",
    category: "education",
    homepage: "https://digital.library.ucla.edu",
    baseUrl: "https://digital.library.ucla.edu",
    ops: [
      {
        path: "/catalog.json",
        operationId: "searchUclaDigital",
        summary: "Search the catalogue by keyword",
        tags: ["library", "search"],
        params: [
          p("q", "string", "school", { required: true, description: "Search words" }),
          p("per_page", "integer", 3, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-morphosource",
    name: "MorphoSource (3D scans of museum specimens)",
    description: "Search thousands of 3D scans of fossils, skulls, bones and other museum specimens that students can view and study, hosted by Duke University.",
    category: "science",
    homepage: "https://www.morphosource.org/api/docs",
    baseUrl: "https://www.morphosource.org",
    ops: [
      {
        path: "/api/media",
        operationId: "searchSpecimenScans",
        summary: "Search 3D specimen scans by keyword",
        tags: ["3d", "specimens"],
        params: [
          p("q", "string", "skull", { required: true, description: "Search words, e.g. a species or body part" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-achievement-standards-network",
    name: "Achievement Standards Network (ASN)",
    description: "Get US learning standards documents, such as the Common Core State Standards, as linked data with the title, subject, jurisdiction, year and top-level statements.",
    category: "education",
    homepage: "http://www.achievementstandards.org",
    baseUrl: "https://asn.desire2learn.com",
    ops: [
      {
        path: "/resources/{documentFile}",
        operationId: "getStandardsDocument",
        summary: "Get a standards document's description and top-level statements",
        tags: ["standards"],
        params: [
          p("documentFile", "string", "D10003FB.json", { in: "path", description: "ASN document id followed by .json: D10003FB.json is Common Core Mathematics, D10003FC.json is Common Core English Language Arts" }),
        ],
      },
    ],
  },
  {
    slug: "us-voteview",
    name: "Voteview (US Congress members and ideology)",
    description: "Lists of every member of a US Congress chamber with party, state, district and ideology scores based on their roll-call votes, from UCLA's Voteview project.",
    category: "government",
    homepage: "https://voteview.com/data",
    baseUrl: "https://voteview.com",
    ops: [
      {
        path: "/static/data/out/members/{file}",
        operationId: "listCongressMembers",
        summary: "Members of the House or Senate in one Congress",
        tags: ["congress", "civics"],
        params: [
          p("file", "string", "S117_members.json", { in: "path", description: "S or H (chamber), the Congress number, then _members.json, e.g. S117_members.json or H118_members.json" }),
        ],
      },
    ],
  },
  {
    slug: "us-nist-randomness-beacon",
    name: "NIST Randomness Beacon",
    description: "A fresh, signed 512-bit random value published every minute by the US National Institute of Standards and Technology, handy for fair random draws and probability lessons.",
    category: "science",
    homepage: "https://csrc.nist.gov/projects/interoperable-randomness-beacons/beacon-20",
    baseUrl: "https://beacon.nist.gov",
    ops: [
      {
        path: "/beacon/2.0/pulse/last",
        operationId: "getLatestRandomPulse",
        summary: "Get the latest random value",
        tags: ["random", "probability"],
        params: [],
      },
    ],
  },
  // ---------- Music education ----------
  {
    slug: "us-medlineplus-genetics",
    name: "MedlinePlus Genetics (US National Library of Medicine)",
    description: "Plain-language summaries of genetic conditions and genes for biology lessons: what they are, how they are inherited and how common they are.",
    category: "health",
    homepage: "https://medlineplus.gov/about/developers/geneticsdatafilesapi/",
    baseUrl: "https://medlineplus.gov",
    ops: [
      {
        path: "/download/genetics/condition/{conditionFile}",
        operationId: "getGeneticCondition",
        summary: "Summary of a genetic condition",
        tags: ["genetics", "health-education"],
        params: [
          p("conditionFile", "string", "sickle-cell-disease.json", { in: "path", description: "Condition name in lower case with hyphens, followed by .json, e.g. down-syndrome.json, cystic-fibrosis.json" }),
        ],
      },
      {
        path: "/download/genetics/gene/{geneFile}",
        operationId: "getGeneSummary",
        summary: "Summary of a gene",
        tags: ["genetics"],
        params: [
          p("geneFile", "string", "hbb.json", { in: "path", description: "Gene symbol in lower case followed by .json, e.g. hbb.json, brca1.json, cftr.json" }),
        ],
      },
    ],
  },
  {
    slug: "us-national-archives-education",
    name: "US National Archives Education Updates",
    description: "Search the US National Archives' blog for teachers: primary sources, lesson ideas and classroom activities on American history and civics.",
    category: "media",
    homepage: "https://education.blogs.archives.gov",
    baseUrl: "https://education.blogs.archives.gov",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "constitution", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-national-archives-prologue",
    name: "Pieces of History (US National Archives)",
    description: "Search the US National Archives' history blog for stories behind documents, photographs and records in the nation's archives.",
    category: "media",
    homepage: "https://prologue.blogs.archives.gov",
    baseUrl: "https://prologue.blogs.archives.gov",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "suffrage", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  // ---------- Careers and term dates outside the US ----------
  {
    slug: "us-folger-shakespeare",
    name: "Folger Shakespeare Library",
    description: "Search the Folger Shakespeare Library's site for play summaries, teaching resources, podcasts and articles on Shakespeare and his world.",
    category: "media",
    homepage: "https://www.folger.edu",
    baseUrl: "https://www.folger.edu",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "hamlet", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-zinn-education-project",
    name: "Zinn Education Project",
    description: "Search free people's-history lessons, articles and teaching materials for US middle and high school classrooms.",
    category: "media",
    homepage: "https://www.zinnedproject.org",
    baseUrl: "https://www.zinnedproject.org",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "reconstruction", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-science-friday",
    name: "Science Friday",
    description: "Search Science Friday's radio segments, articles and free classroom STEM activities.",
    category: "media",
    homepage: "https://www.sciencefriday.com",
    baseUrl: "https://www.sciencefriday.com",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "volcano", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  // ---------- More US state and university digital archives ----------
  {
    slug: "us-nafme-music-education",
    name: "NAfME (National Association for Music Education)",
    description: "Search articles, lesson ideas and advocacy resources for US music teachers.",
    category: "media",
    homepage: "https://nafme.org",
    baseUrl: "https://nafme.org",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "ukulele", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-weareteachers",
    name: "We Are Teachers",
    description: "Search classroom ideas, printable activities and practical advice written for US K-12 teachers.",
    category: "media",
    homepage: "https://www.weareteachers.com",
    baseUrl: "https://www.weareteachers.com",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "fractions", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-cult-of-pedagogy",
    name: "Cult of Pedagogy",
    description: "Search articles and podcast episodes on teaching strategies, classroom management and education technology.",
    category: "media",
    homepage: "https://www.cultofpedagogy.com",
    baseUrl: "https://www.cultofpedagogy.com",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "feedback", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-education-next",
    name: "Education Next",
    description: "Search research and opinion on US school policy, from tutoring and testing to school choice.",
    category: "media",
    homepage: "https://www.educationnext.org",
    baseUrl: "https://www.educationnext.org",
    ops: [
      {
        path: "/wp-json/wp/v2/search",
        operationId: "searchArticles",
        summary: "Search articles by keyword (titles and links)",
        tags: ["news", "search"],
        params: [
          p("search", "string", "tutoring", { required: true, description: "Search words" }),
          p("per_page", "integer", 5, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "geogebra-materials",
    name: "GeoGebra Classroom Resources",
    description: "Search free interactive maths activities and applets made with GeoGebra, by topic.",
    category: "education",
    homepage: "https://www.geogebra.org/materials",
    baseUrl: "https://api.geogebra.org",
    ops: [
      {
        path: "/v1.0/search/applets",
        operationId: "searchMathApplets",
        summary: "Search interactive maths activities",
        tags: ["maths", "activities"],
        params: [
          p("query", "string", "triangle", { required: true, description: "Search words" }),
          p("size", "integer", 5, { required: true, description: "Number of results" }),
        ],
      },
    ],
  },
];
