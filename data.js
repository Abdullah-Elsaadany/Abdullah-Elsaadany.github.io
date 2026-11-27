/* ==========================================================
   SITE CONTENT — edit this file to update the website.
   ========================================================== */

window.SITE = {
  contact: {
    phone: "+20 102 331 8820",
    phoneLink: "tel:+201023318820",
    whatsapp: "https://wa.me/201023318820",
    email: "abdullahmohamed222677@gmail.com",
    linkedin: "https://www.linkedin.com/in/abdullah-elsaadany/",
    tryhackme: "https://tryhackme.com/p/AbdulllahMohamed",
    cv: "assets/Abdullah_Elsaadany_CV.pdf"
  },

  /* Experience: newest first */
  experience: [
    {
      company: "CIT VERICASH", role: "AI Operations", area: "Automation & Operations",
      date: "Nov 2026 — Present", current: true,
      points: [
        "Automate time-consuming jobs with AI, giving the team back hours of manual work.",
        "Run day-to-day operations: system monitoring and resolving support tickets."
      ],
      tags: ["AI Automation", "Monitoring", "Ticketing"]
    },
    {
      company: "Delta Urban Developments", role: "IT Engineer", area: "Help Desk & Network Security",
      date: "Aug 2026 — Nov 2026",
      points: [
        "First line of support for employees across the company.",
        "Owned firewall rules and kept the company network stable."
      ],
      tags: ["Firewall Rules", "Help Desk", "Network Stability"]
    },
    {
      company: "Click ITS", role: "IT Intern", area: "Network Security",
      date: "Jul 2026 — Aug 2026",
      points: [
        "Configured FortiGate firewalls: policies, security profiles and VPNs.",
        "Built SD-WAN, Site-to-Site IPsec VPN and SSL VPN scenarios in PNETLab and troubleshot them."
      ],
      tags: ["FortiGate", "SD-WAN", "IPsec / SSL VPN", "PNETLab"]
    },
    {
      company: "Orange Egypt", role: "IT Intern", area: "SOC & Networking",
      date: "Sep 2025 — Oct 2025",
      points: [
        "Worked alongside the SOC team analysing network traffic and security alerts.",
        "Helped configure BGP dynamic routing and manage data-center VPC networks.",
        "Mapped cyberattacks to every OSI layer and their countermeasures."
      ],
      tags: ["SOC", "BGP", "VPC", "Traffic Analysis"]
    },
    {
      company: "GUPCO", role: "IT Intern", area: "Gulf of Suez Petroleum Co.",
      date: "Jun 2025 — Jul 2025",
      points: [
        "Rotated across system maintenance, help desk and network management.",
        "Led a team presentation on security principles — the team won the Best Group Award."
      ],
      tags: ["Leadership", "Best Group Award", "Systems"]
    },
    {
      company: "Global Auto BMW", role: "IT Intern", area: "Network Security",
      date: "Jun 2025",
      points: [
        "Firewall configuration plus static and dynamic routing.",
        "Improved internal network protection and data-transfer efficiency."
      ],
      tags: ["Firewalls", "Routing"]
    },
    {
      company: "Petrobel", role: "IT Intern", area: "Networking",
      date: "Jul 2024 — Aug 2024",
      points: [
        "Switching, VLAN configuration and SSH/Telnet management.",
        "OSI-layer troubleshooting of connectivity issues across nodes."
      ],
      tags: ["VLANs", "Switching", "Troubleshooting"]
    },
    {
      company: "Tharwa-Breda", role: "IT Intern", area: "Petroleum Service Co.",
      date: "Jul 2024",
      points: [
        "Contributed to firewall setup and dynamic routing configuration.",
        "Supported daily monitoring for stable, secure connectivity."
      ],
      tags: ["Firewalls", "Monitoring"]
    }
  ],

  /* Projects — cat: ai | security | network | web
     Projects with "shots" are shown as large featured cards with screenshots.
     shot: "phone" (mobile screenshots) | "browser" (website) | "window" (desktop app / page) */
  projects: [
    { title: "Brain Tumor Detection App", cat: "ai", badge: "Graduation · Excellent",
      text: "A Flutter mobile app that uses a CNN deep-learning model and medical image processing to classify brain tumors and support early diagnosis.",
      tags: ["Deep Learning", "CNN", "Flutter", "Medical Imaging"],
      shot: "phone", shots: ["assets/projects/app-1.png", "assets/projects/app-2.png", "assets/projects/app-3.png"] },
    { title: "College Web Projects", cat: "web",
      text: "Designed and built several websites during university — responsive layouts, interactive front-ends and clean UI.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      shot: "browser", shots: ["assets/projects/web-1.png", "assets/projects/web-2.png"] },
    { title: "SOC Investigation Labs", cat: "security",
      text: "Hunted brute-force attacks, analysed phishing and correlated logs in Splunk, and completed hands-on SOC investigation challenges on TryHackMe.",
      tags: ["Splunk", "SIEM", "TryHackMe", "Blue Team"],
      shot: "window", shots: ["assets/projects/tryhackme.png"],
      link: { label: "TryHackMe profile", url: "https://tryhackme.com/p/AbdulllahMohamed" } },
    { title: "Ransomware Simulation", cat: "security",
      text: "Sandboxed, educational ransomware with AES-256-CBC encryption and a full recovery and integrity-validation engine.",
      tags: ["Python", "AES-256", "Malware Analysis"],
      shot: "window", shots: ["assets/projects/ransomware.png"] },
    { title: "Trust Model for Fog/Cloud Security", cat: "ai", badge: "Research · Excellent",
      text: "Two machine-learning models that score the trustworthiness of fog and cloud nodes to protect distributed systems.",
      tags: ["Machine Learning", "Cloud Security"] },
    { title: "VMware Cybersecurity Lab", cat: "security",
      text: "A full virtual enterprise: firewall, Windows Server Active Directory, Linux MITM monitoring and security testing.",
      tags: ["VMware", "Active Directory", "Linux"] },
    { title: "Cisco Network Labs", cat: "network",
      text: "Large Packet Tracer topologies plus real switch configuration over SSH, Telnet and serial (VLANs, STP, OSPF).",
      tags: ["Cisco", "OSPF", "VLANs", "STP"] }
  ],

  /* Certificates
     status: "done" | "progress" | "soon"
     image:  put the certificate picture in assets/certificates/ with this exact name.
             If the file exists, the card shows it automatically with a "View" button.
     art:    the designed cover shown while there is no picture (icon: spark | shield | network | flag | award). */
  certificates: [
    { title: "Cybersecurity Diploma — SOC", issuer: "AMIT Learning", date: "Sep 2025 — May 2026", status: "done",
      grade: "Grade 95%",
      detail: "Security Operations · SIEM Solutions · Network Security · Web Attacks · Linux · Windows",
      image: "assets/certificates/amit-soc-diploma.webp" },
    /* One course, two certificates (CPD + IAO). When they arrive:
       save them as cpd.jpg and iao.jpg and change status to "done". */
    { title: "AI Skills for Workplaces", issuer: "Truvar Academy", date: "Oct — Nov 2026", status: "soon",
      grade: "CPD & IAO Accredited",
      detail: "Two accredited certificates (CPD and IAO) will be added here soon.",
      image: "assets/certificates/cpd.jpg",
      image2: "assets/certificates/iao.jpg",
      art: { icon: "spark", c1: "#9b7bff", c2: "#4f8cff", short: "AI Skills", slots: ["CPD", "IAO"] } },
    { title: "FortiGate NSE4", issuer: "Fortinet · Self-study", date: "Jul — Aug 2026", status: "done",
      detail: "VPN · Firewall policies · SD-WAN · Monitoring",
      image: "assets/certificates/fortigate-nse4.jpg",
      art: { icon: "shield", c1: "#ff5a4e", c2: "#ff9f43", short: "NSE 4" } },
    { title: "CCNA Routing & Switching", issuer: "Cisco · Self-study", date: "Jun — Sep 2024", status: "done",
      detail: "Routing & switching fundamentals",
      image: "assets/certificates/ccna.jpg",
      art: { icon: "network", c1: "#1fb6ff", c2: "#2ee2c4", short: "CCNA" } },
    { title: "SOC Level 1 & 2 Paths", issuer: "TryHackMe", date: "Ongoing", status: "progress",
      detail: "Hands-on SOC analyst training",
      image: "assets/certificates/tryhackme-soc.jpg",
      art: { icon: "flag", c1: "#2ee27a", c2: "#a3e635", short: "SOC L1 · L2" } }
  ]
};
