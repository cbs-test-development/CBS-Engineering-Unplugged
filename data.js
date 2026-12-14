/*
  ============================================================
  CBS ENGINEERING UNPLUGGED — CONTENT FILE
  ============================================================
  Edit the text and table rows below to update the website.
  No coding experience needed — just follow these rules:

  1. Keep all text inside quotes "like this".
  2. Every row/item needs a comma "," after it, EXCEPT the very
     last item in a list (the one right before a closing ] or }).
  3. To add a new row, copy an existing row (the part between
     the { and }), paste it above or below, then edit the text.
  4. To remove a row, delete it (the whole { ... } block,
     including its comma).
  5. If a link/file isn't ready yet, just leave the text as "".
  6. After editing, save the file and refresh the website —
     GitHub Pages will pick up changes automatically once pushed.
  ============================================================
*/

const SITE_DATA = {

  // ---- Header / About section text ----
  about: {
    title: "CBS Engineering Unplugged",
    tagline: "REAL ENGINEERING. REAL KNOWLEDGE. UNFILTERED.",
    paragraphs: [
      "CBS Engineering Unplugged is a biweekly forum designed to help us better understand the technologies, products, processes, and people that drive our business.",
      "These sessions are led by subject matter experts from across our extended engineering organization and are open to Product Line Managers and all other CBS team members interested in expanding their technical and business knowledge. Whether you're new to the team, building your technical foundation, or an experienced team member looking to deepen existing knowledge and gain exposure to areas outside your day-to-day role, these sessions are for you.",
      "We encourage everyone to participate, ask questions, share experiences, and suggest future topics. Feel free to invite other CBS team members who may benefit.",
     "<strong>NOTE</strong> : If you are unable to access the recordings or presentations, please reach out to Valley Greeen FCI IT to get access to the Engineering Unplugged CBS sharepoint."
    ]
  },

  // ---- Cadence & Logistics list ----
  logistics: [
    { label: "Frequency", value: "Every other week (biweekly Wednesdays 3pm EST)" },
    { label: "Recording", value: "All sessions are recorded" },
    { label: "Materials", value: "Presentation slides are posted after each session (see archive below)" },
    { label: "Audio", value: "Please stay muted unless you're speaking" },
    { label: "Who can attend", value: "Open to all CBS team members — Forward this page/meeting invite to anyone who'd benefit." }
  ],

  // ---- Upcoming Session (single, most recent) ----
  // "date" and "time" are used to build the live countdown banner at the
  // top of the page. Keep "time" in the format "3:00 PM EST" (or EDT).
  // EST/EDT both mean Eastern Time; daylight saving is applied from the date.
  upcomingSession: {
    date: "December 16th, 2026",
    time: "3:00 PM EST",
    topic: "Product portfolio updates and roadmaps (including Sentry HD and PHD3",
    presenter: "Kyle Klinger"
  },

  // ---- Session Archive (past sessions with recordings/slides) ----
  // recordingUrl / slidesUrl: paste a link, or leave as "" if none yet.
  sessionArchive: [
    {
      date: "August 26th, 2026",
      topic: "Intro to BERT Automation / BERT SI Data HTML Dashboard",
      presenter: "Joe Bongiorno & Quinn Gaumer",
      recordingLabel: "CBS Engineering Unplugged- 20260826_12037-Meeting Recording.mp4",
      recordingUrl: "https://amphenolfci.sharepoint.com/:v:/s/CBS-SharePoint-Site/IQBtxYxcCtGdTq08Uc2ZvkWpARkqkXSQs33HvEhsjgbWukY?e=QxQG5v",
      slidesLabel: "Intro to BERT Automation.pptx",
      slidesUrl: "https://amphenolfci.sharepoint.com/:p:/s/CBS-SharePoint-Site/IQDsV2lpp9XDQq76jJjHHs8DASENO-kMvKjbWRJNATlfquU?e=l6uCzn"
    },
    {
      date: "September 9th, 2026",
      topic: "Group Level Quality for CBS",
      presenter: "Kevin Johnson",
      recordingLabel: "CBS Engineering Unplugged- GroupLevelQuality.mp4",
      recordingUrl: "https://amphenolfci.sharepoint.com/:v:/s/CBS-SharePoint-Site/IQBBUamRhZPlTJxXQsb7VVIuAf5iYaELfF3wabwA672sBwE?e=F3Zz3f",
      slidesLabel: "Quality Strategy 2026-7 RevE- Kevin Johnson.pptx",
      slidesUrl: "https://amphenolfci.sharepoint.com/:p:/s/CBS-SharePoint-Site/IQBbWMYQZGEdQrFA6Olb0XJhAbmGswSXRBL2wFy1cNryo54?e=J7jcsC"
    },
    {
      date: "September 23rd, 2026",
      topic: "Product Engineering",
      presenter: "Aaron Pressley",
      recordingLabel: "CBS Engineering Unplugged- Product Engineering.mp4",
      recordingUrl: "https://amphenolfci.sharepoint.com/:v:/s/CBS-SharePoint-Site/IQC_tYldedjVSZrJihQOVOdLAVGAh3qcnzsm12WuZxkKUd4?e=2uUTDp",
      slidesLabel: "Product Engineering - Aaron Pressley.pptx",
      slidesUrl: "https://amphenolfci.sharepoint.com/:p:/s/CBS-SharePoint-Site/IQDqoXrjX5MpR7vigS7MbikhATXfliJ2uRgFy-L--1oPLp4?e=zAUqsf"
    },
    {
      date: "October 7th, 2026",
      topic: "SI for 224G and Emerging Technologies",
      presenter: "JR Racines",
      recordingLabel: "CBS Engineering Unplugged- SI for 224G and Emerging Technologies.mp4",
      recordingUrl: "https://amphenolfci.sharepoint.com/:v:/s/CBS-SharePoint-Site/IQC9P8IB9QARS76Rk1KIN7YvAfX6hizvWT7muhstT-sR934?e=v1XiYl",
      slidesLabel: "SI for 224G and Emerging Technologies.pdf",
      slidesUrl: "https://amphenolfci.sharepoint.com/:b:/s/CBS-SharePoint-Site/IQClWSQ8BFYlQYBvMvdtghqFAfYhEPF1ygxXRth03wlfEnI?e=Jnn1Yy"
    },
    {
      date: "October 21st, 2026",
      topic: "Signal Integrity 101",
      presenter: "Stephen Smith",
      recordingLabel: "CBS Engineering Unplugged- Signal Integrity 101.mp4",
      recordingUrl: "https://amphenolfci.sharepoint.com/:v:/s/CBS-SharePoint-Site/IQA1bg8DT1hgQb-DvJkW4HO9AS1uOh4iRfr1uNSc0NaoyR4?e=Yg4Yak",
      slidesLabel: "Signal Integrity 101",
      slidesUrl: "https://amphenolfci.sharepoint.com/:b:/s/CBS-SharePoint-Site/IQC0Yhtsh1wwQ5bguJceOachAR4atCkT542WDf9nAv-NP-0?e=Q5CvVv"
    },
    {
      date: "November 4th, 2026",
      topic: "Manufacturing and Factory Fundamentals",
      presenter: "Derek Brickner",
      recordingLabel: "CBS Engineering Unplugged- Manufacturing and Factory Fundamentals.mp4",
      recordingUrl: "https://amphenolfci.sharepoint.com/:v:/s/CBS-SharePoint-Site/IQDAB6vAIR_MT7RI_Ul4LMEIASyim2sYUi-5N3euTEwBz1M?e=jHpwGH",
      slidesLabel: "Manufacturing and Factory Fundamentals",
      slidesUrl: "https://amphenolfci.sharepoint.com/:p:/s/CBS-SharePoint-Site/IQBCY5ObCiuySYZJ48PV8XyyAUsXIh7bEXXsktAV3Smo2Oc?e=ejq4N7"
    },
    {
      date: "December 2nd, 2026",
      topic: "Signal Integrity fundamentals and advanced applications",
      presenter: "Steve Blasko",
      recordingLabel: "CBS Engineering Unplugged- Signal Integrity fundamentals and advanced applications.mp4",
      recordingUrl: "https://amphenolfci.sharepoint.com/:v:/s/CBS-SharePoint-Site/IQA1DA8edmd0Tbmui3nyJ3iDATd4vFiNEguA17e9sAijJSU?e=XYJAOy",
      slidesLabel: "Signal Integrity fundamentals and advanced applications",
      slidesUrl: "https://amphenolfci.sharepoint.com/:u:/s/CBS-SharePoint-Site/IQB7D_rYTc5zQbTxEGjQRKgdAei6nAzWfrV3BnlbCg4ghJ8?e=bhxtBp"
    }
  ],

  // ---- Proposed Upcoming Topics and Speakers ----
  // (may change based on speaker availability)
  proposedTopics: [
    { presenter: "Kyle Klinger", topic: "Product portfolio updates and roadmaps (including Sentry HD and PHD3)", date: "12/16/26" },
    { presenter: "Janet Wazeter", topic: "Introduction to HR and key APH resources", date: "01/13/27" },
    { presenter: "David Bush", topic: "Introduction to Momentum", date: "01/27/27" },
    { presenter: "Mike Sykes", topic: "Mechanical component design", date: "02/10/27" },
    { presenter: "Merrick Moeller", topic: "SI and test Engineering", date: "02/24/27" },
    { presenter: "Michael Long", topic: "Introduction to Applications development Engineering", date: "03/10/27" },
    { presenter: "Chris Koviloski", topic: "Mechanical Engineering at Amphenol", date: "03/24/27" },
    { presenter: "Chris Young", topic: "What does CX mean for Amphenol", date: "04/07/27" },
    { presenter: "Peter Muller", topic: "NPI Quality", date: "04/21/27" },
    { presenter: "David Bush", topic: "Amphenol processes, tools, and organizational topics", date: "05/05/27" },
    { presenter: "Rich Gauthier", topic: "Finance Basics", date: "05/19/27" },
    { presenter: "Scott Coyle", topic: "Program Management at CBS", date: "06/02/27" },
    { presenter: "PLMs", topic: "Customer profiles (NVIDIA, AMD, Google, MSFT, AWS)", date: "06/16/27" },
    { presenter: "Neil Delaplane", topic: "What is Field Service", date: "06/30/27" },
    { presenter: "Kaitlyn Rosener", topic: "Introduction Mechanical Integrity", date: "07/14/27" },
    { presenter: "Bradley Schultz", topic: "What is Failure Analysis", date: "07/28/27" },
    { presenter: "Daid Theiss", topic: "CT technology at Amphenol", date: "08/11/27" },
    { presenter: "Ian Derstler", topic: "Floats", date: "08/25/27" },
    { presenter: "Michael Long", topic: "Lessons learned on CC", date: "09/08/27" }
  ]

};
