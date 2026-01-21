import mongoose from "mongoose";
import KeyConcern from "../models/keyConcernModel.js"; 

const keyConcernsData = [
  {
    name: "Environmental Impact: Concerns over habitat destruction, water contamination, and air pollution.",
    mitigationPlan: "ESIA + EMP + monitoring",
    objective: "Minimize environmental footprint and ensure compliance with standards.",
  },
  {
    name: "Health Risks: Potential health hazards from emissions and spills affecting local populations.",
    mitigationPlan: "Health risk assessment + air/water testing + local drills",
    objective: "Safeguard community health while minimizing reputational risk and ensuring operational continuity.",
  },
  {
    name: "Cultural Heritage: Protection of indigenous lands and cultural sites from exploitation.",
    mitigationPlan: "CHIA + FPIC + site protection",
    objective: "Respect cultural values to build community trust and reduce delays or legal challenges.",
  },
  {
    name: "Economic Benefits: Expectations for local employment opportunities and business development.",
    mitigationPlan: "Local hiring plan + SME procurement",
    objective: "Stimulate locl economies while enhancing social license and local stakeholder support.",
  },
  {
    name: "Fair Compensation: Adequate compensation for land use and resource extraction.",
    mitigationPlan: "Transparent valuation + community consultation + written agreements",
    objective: "Build credibility and avoid disputes that could delay operations or affect future access.",
  },
  {
    name: "Community Displacement: Risks of displacement due to project developments.",
    mitigationPlan: "Resettlement plan + FPIC + fair land acquisition",
    objective: "Ensure ethical land use while minimizing legal, social, and reputational risks.",
  },
  {
    name: "Infrastructure Strain: Impact on local infrastructure like roads, schools, and healthcare facilities.",
    mitigationPlan: "Infrastructure support plan + government coordination",
    objective: "Improve shared infrastructure to support stable operations and enhance public goodwill.",
  },
  {
    name: "Transparency: Desire for clear and honest communication about project impacts and benefits.",
    mitigationPlan: "Regular updates + multi-platform info + open forums",
    objective: "Strengthen stakeholder confidence and reduce misinformation or resistance to the project.",
  },
  {
    name: "Environmental Justice: Ensuring that vulnerable communities are not disproportionately affected.",
    mitigationPlan: "Impact mapping + targeted support + inclusion of vulnerable groups",
    objective: "Demonstrate inclusive impact management to support ESG performance and reduce litigation risk.",
  },
  {
    name: "Regulatory Compliance: Adherence to local and international environmental standards.",
    mitigationPlan: "Audit checklist + align with AMDAL/IFC + permit tracking",
    objective: "Avoid fines, shutdowns, and reputation damage through consistent regulatory performance.",
  },
  {
    name: "Emergency Preparedness: Plans for responding to spills, leaks, or other accidents.",
    mitigationPlan: "Response plan + community drills + equipment readiness",
    objective: "Protect people and assets, ensuring business continuity in crisis scenarios.",
  },
  {
    name: "Climate Change: Contribution of operations to global warming and climate change.",
    mitigationPlan: "GHG inventory + emission reduction plan + offsets strategy",
    objective: "Demonstrate climate responsibility to improve ESG ratings and secure long-term investor and regulatory trust.",
  },
  {
    name: "Resource Depletion: Concerns over the sustainability of resource extraction.",
    mitigationPlan: "Resource management plan + efficiency monitoring",
    objective: "Ensure long-term resource availability while improving operational efficiency and cost savings.",
  },
  {
    name: "Wildlife Protection: Safeguarding local wildlife and biodiversity.",
    mitigationPlan: "Biodiversity study + exclusion zones + habitat restoration",
    objective: "Minimize ecological disruption to maintain compliance and public support for ongoing operations.",
  },
  {
    name: "Noise Pollution: Impact of noise from drilling and transportation on local communities.",
    mitigationPlan: "Noise barriers + scheduling limits + community alerts",
    objective: "Reduce noise-related complaints and operational interruptions by maintaining community well-being.",
  },
  {
    name: "Water Usage: High water consumption and its effects on local water resources.",
    mitigationPlan: "Water sourcing plan + reuse systems + local impact review",
    objective: "Promote sustainable water use to preserve local resources and prevent operational restrictions.",
  },
  {
    name: "Air Quality: Emissions affecting air quality and public health.",
    mitigationPlan: "Emission controls + air monitoring + public disclosure",
    objective: "Protect public health and meet regulatory requirements to maintain a stable operating environment.",
  },
  {
    name: "Soil Contamination: Risks of soil degradation and contamination.",
    mitigationPlan: "Spill prevention + soil testing + remediation plan",
    objective: "Prevent long-term environmental liabilities and protect project integrity.",
  },
  {
    name: "Community Health Services: Adequacy of local health services to address project-related health issues.",
    mitigationPlan: "Medical support fund + health partnerships + mobile clinics",
    objective: "Support resilient local health systems to build goodwill and reduce reputational and operational risks.",
  },
  {
    name: "Worker Safety: Ensuring the safety of workers and contractors on-site.",
    mitigationPlan: "OHS standards + PPE + regular safety training",
    objective: "Ensure a zero-harm workplace to protect workforce productivity and meet legal and ethical responsibilities.",
  },
  {
    name: "Community Engagement: Involvement of local communities in decision-making processes.",
    mitigationPlan: "Stakeholder forum + feedback loop + local reps involved",
    objective: "Strengthen social license and reduce conflict by enabling inclusive, informed decision-making.",
  },
  {
    name: "Economic Diversification: Opportunities for communities to diversify their economies beyond oil and gas.",
    mitigationPlan: "Local business support + skills training + non-O&G projects",
    objective: "Foster long-term community resilience while reducing dependence-related reputational risks.",
  },
  {
    name: "Education and Training: Provision of education and training programs for local populations.",
    mitigationPlan: "Vocational programs + school support + O&G literacy sessions",
    objective: "Build local capacity to enhance employment readiness and reinforce positive company presence.",
  },
  {
    name: "Supply Chain Opportunities: Inclusion of local businesses in the project's supply chain.",
    mitigationPlan: "SME support + open tender + local vendor training",
    objective: "Strengthen local economies while improving supply chain resilience and enhancing community support.",
  },
  {
    name: "Access to Information: Availability of project-related information to the public.",
    mitigationPlan: "Local info centers + multilingual materials + regular briefings",
    objective: "Promote transparency and trust, reducing misinformation and reputational risks.",
  },
  {
    name: "Legal Rights: Protection of legal rights for landowners and communities.",
    mitigationPlan: "Legal aid access + land rights validation + grievance support",
    objective: "Uphold legal and ethical standards to reduce litigation risk and build lasting partnerships.",
  },
  {
    name: "Land Ownership: Clarity on land ownership and usage rights.",
    mitigationPlan: "Land mapping + government verification + FPIC process",
    objective: "Ensure land access legitimacy and reduce disputes that could delay operations.",
  },
  {
    name: "Social License to Operate: Gaining and maintaining community trust and acceptance.",
    mitigationPlan: "Continuous engagement + benefit sharing + trust-building",
    objective: "Secure long-term operational stability through active stakeholder trust and inclusion.",
  },
  {
    name: "Project Delays: Impact of project delays on local communities and economies.",
    mitigationPlan: "Risk communication + updated timeline sharing + early consultation",
    objective: "Minimize social and economic disruption while safeguarding project delivery schedules.",
  },
  {
    name: "Revenue Sharing: Fair distribution of revenues generated from resource extraction.",
    mitigationPlan: "Transparent royalty disclosure + regional development fund",
    objective: "Align with national and regional development goals to protect reputation and support long-term partnerships.",
  },
  {
    name: "Local Content Policies: Implementation of policies favoring local employment and procurement.",
    mitigationPlan: "Hiring targets + procurement quotas + monitoring reports",
    objective: "Enhance local value creation while meeting regulatory and stakeholder expectations.",
  },
  {
    name: "Infrastructure Development: Development of infrastructure that benefits local communities.",
    mitigationPlan: "Joint planning with local gov’t + legacy asset design",
    objective: "Leave a positive footprint that supports both community needs and corporate visibility.",
  },
  {
    name: "Cultural Sensitivity: Respect for local customs, traditions, and practices.",
    mitigationPlan: "Cultural training + event coordination + local liaison hiring",
    objective: "Avoid cultural missteps and build stronger relationships with host communities.",
  },
  {
    name: "Access to Services: Ensuring continued access to essential services during project operations.",
    mitigationPlan: "Coordination with public service providers + phased work plans",
    objective: "Prevent disruption to local services and maintain public cooperation and goodwill.",
  },
  {
    name: "Public Health Initiatives: Implementation of health programs to mitigate project impacts.",
    mitigationPlan: "Community health screenings + sanitation programs + education",
    objective: "Improve local health outcomes to reduce opposition and strengthen social performance credentials.",
  },
  {
    name: "Community Resilience: Building resilience in communities to withstand project-related changes.",
    mitigationPlan: "Livelihood training + social fund access + disaster planning",
    objective: "Help communities adapt to change, reducing dependency and enhancing long-term project support.",
  },
  {
    name: "Sustainable Practices: Adoption of sustainable and responsible operational practices.",
    mitigationPlan: "ESG roadmap + resource efficiency targets + renewable pilots",
    objective: "Align operations with global sustainability standards to attract responsible investors and improve ESG ratings.",
  },
  {
    name: "Conflict Resolution: Mechanisms for addressing and resolving conflicts with local communities.",
    mitigationPlan: "Local mediation panels + third-party facilitators + tracking system",
    objective: "Resolve disputes early to prevent escalation, project delays, or reputational damage.",
  },
  {
    name: "Monitoring and Reporting: Regular monitoring and reporting of environmental and social impacts.",
    mitigationPlan: "Community-involved monitoring + public dashboards",
    objective: "Enhance transparency and build trust by actively involving communities in monitoring efforts.",
  },
  {
    name: "Third-Party Audits: Independent audits to assess compliance with environmental and social standards.",
    mitigationPlan: "Annual audits + public summary + stakeholder validation",
    objective: "Strengthen credibility and ensure compliance through independent assessments and stakeholder feedback.",
  },
  {
    name: "Community Development Programs: Investment in programs that promote long-term community development.",
    mitigationPlan: "Long-term investment + community co-design + impact tracking",
    objective: "Foster sustainable development and positive relationships by co-designing impactful programs with communities.",
  },
  {
    name: "Gender Equality: Ensuring gender equality in employment and community engagement.",
    mitigationPlan: "Gender-inclusive hiring + women-led engagement forums",
    objective: "Promote diversity and inclusion, enhancing workplace culture and community relations.",
  },
  {
    name: "Youth Involvement: Engaging youth in project-related activities and decision-making.",
    mitigationPlan: "Youth councils + skill-building programs + internships",
    objective: "Empower the next generation, building a skilled workforce and fostering long-term community support.",
  },
  {
    name: "Elderly Support: Providing support for elderly community members affected by projects.",
    mitigationPlan: "Outreach programs + mobility access + social support services",
    objective: "Demonstrate social responsibility and care for all community members, enhancing company reputation.",
  },
  {
    name: "Disability Inclusion: Ensuring accessibility and inclusion for people with disabilities.",
    mitigationPlan: "Accessibility audits + inclusive design + job access for PWDs",
    objective: "Uphold human rights and strengthen community ties by promoting inclusivity.",
  },
  {
    name: "Indigenous Rights: Recognition and respect for indigenous peoples' rights and territories.",
    mitigationPlan: "FPIC + land recognition + representation in decision-making",
    objective: "Build trust and ensure ethical operations by respecting indigenous rights and involving them in decisions.",
  },
  {
    name: "Traditional Knowledge: Incorporation of traditional ecological knowledge in project planning.",
    mitigationPlan: "Integrate local knowledge in ESIA + co-research initiatives",
    objective: "Enhance project sustainability and community relations by valuing traditional knowledge.",
  },
  {
    name: "Access to Justice: Ensuring communities have access to legal recourse for grievances.",
    mitigationPlan: "Legal aid + grievance hotline + community legal clinics",
    objective: "Strengthen community trust and ensure fair treatment by providing legal support and transparent grievance processes.",
  },
  {
    name: "Community-Led Initiatives: Support for initiatives led by local communities.",
    mitigationPlan: "Microgrants + technical support + local planning rights",
    objective: "Empower communities and foster innovation by supporting their initiatives.",
  },
  {
    name: "Land Rehabilitation: Plans for land rehabilitation post-project completion.",
    mitigationPlan: "Closure plan + soil restoration + community input",
    objective: "Ensure environmental sustainability and positive legacy by rehabilitating land with community involvement.",
  },
  {
    name: "Economic Opportunities: Potential for local businesses to benefit from project activities.",
    mitigationPlan: "Local SME support + contractor capacity building",
    objective: "Stimulate local economies and strengthen supply chains by supporting local businesses.",
  },
  {
    name: "Employment Opportunities: Availability of jobs for local residents.",
    mitigationPlan: "Hiring platform + local job fair + hiring quotas",
    objective: "Enhance community support and reduce unemployment by providing local employment opportunities.",
  },
  {
    name: "Supply Chain Participation: Opportunities for local suppliers to participate in the project's supply chain.",
    mitigationPlan: "Vendor registration + local procurement training",
    objective: "Strengthen local economies and supply chains by integrating local suppliers.",
  },
  {
    name: "Training Programs: Access to training programs to build local capacity.",
    mitigationPlan: "Partnerships with experieced technical training sector/ schools + O&G career training",
    objective: "Develop a skilled workforce and enhance community relations by providing training programs.",
  },
  {
    name: "Infrastructure Improvements: Enhancements to local infrastructure resulting from the project.",
    mitigationPlan: "Co-investment with local gov’t + community needs mapping",
    objective: "Improve community well-being and project acceptance by investing in local infrastructure.",
  },
  {
    name: "Public Services: Impact of the project on public services like education and healthcare.",
    mitigationPlan: "MoU with service providers + gap funding support",
    objective: "Ensure uninterrupted access to essential services while reinforcing the company’s role as a development partner in the region.",
  },
  {
    name: "Community Relations: Maintaining positive relationships with local communities.",
    mitigationPlan: "Liaison officers + regular listening sessions",
    objective: "Strengthen social license to operate by fostering trust-based, responsive relationships with communities.",
  },
  {
    name: "Environmental Awareness: Raising awareness about environmental issues related to the project.",
    mitigationPlan: "School programs + local campaigns + info sessions",
    objective: "Promote environmental literacy to support long-term stewardship and demonstrate corporate environmental leadership.",
  },
  {
    name: "Cultural Awareness: Promoting understanding and respect for local cultures.",
    mitigationPlan: "Cultural briefings + heritage integration + respect protocols",
    objective: "Enhance mutual respect and operational harmony through culturally sensitive practices and local alignment.",
  },
  {
    name: "Policy Advocacy: Engagement in policy advocacy related to the oil and gas sector.",
    mitigationPlan: "Government dialogue + industry roundtables + white papers",
    objective: "Influence responsible energy policy development while aligning project outcomes with national and local priorities.",
  },
  {
    name: "Regulatory Compliance: Ensuring compliance with local regulations and standards.",
    mitigationPlan: "Internal audits + compliance officer + third-party review",
    objective: "Minimize legal and reputational risk by exceeding regulatory expectations and ensuring robust internal governance.",
  },
  {
    name: "Corporate Social Responsibility: Implementation of CSR initiatives that benefit local communities.",
    mitigationPlan: "Targeted CSR plan + KPI monitoring + community co-design",
    objective: "Deliver measurable, locally relevant social impact that supports the company’s ESG and sustainability commitments.",
  },
  {
    name: "Economic Diversification: Supporting efforts to diversify local economies.",
    mitigationPlan: "Support non-O&G sectors + entrepreneurship training",
    objective: "Contribute to community resilience and reduce dependency on oil and gas by supporting alternative livelihoods.",
  },
  {
    name: "Public Perception: Managing public perception of the project and its impacts.",
    mitigationPlan: "Media briefings + community tours + myth-busting factsheets",
    objective: "Build a strong, credible corporate image that supports stakeholder confidence and long-term reputation.",
  },
  {
    name: "Media Relations: Engaging with media to communicate project developments and benefits.",
    mitigationPlan: "Press releases + media training + issue briefings",
    objective: "Foster accurate, balanced coverage of company operations through proactive and professional media engagement.",
  },
  {
    name: "Stakeholder Communication: Maintaining open lines of communication with stakeholders.",
    mitigationPlan: "Multi-platform updates + feedback loop + focal persons",
    objective: "Build transparency and inclusive dialogue to support informed stakeholder participation and minimize misinformation.",
  },
  {
    name: "Community Feedback: Mechanisms for receiving and addressing community feedback.",
    mitigationPlan: "Suggestion boxes + digital feedback + follow-up reports",
    objective: "Enhance responsiveness and continuous improvement by institutionalizing stakeholder feedback in decision-making.",
  },
  {
    name: "Conflict Management: Strategies for managing and resolving conflicts with stakeholders.",
    mitigationPlan: "Mediation team + joint resolution panels + escalation protocol",
    objective: "Reduce disruptions and improve relationships by implementing proactive and inclusive conflict resolution mechanisms.",
  },
  {
    name: "Risk Management: Identifying and mitigating risks associated with the project.",
    mitigationPlan: "Risk register + mitigation plans + real-time monitoring",
    objective: "Safeguard project continuity and stakeholder trust through robust risk identification, mitigation, and preparedness.",
  },
  {
    name: "Project Transparency: Providing transparent information about project activities and impacts.",
    mitigationPlan: "Public disclosures + multilingual updates + regular reporting",
    objective: "Establish company credibility and stakeholder confidence through clear, consistent, and accessible communication.",
  },
  {
    name: "Environmental Stewardship: Commitment to environmental stewardship and sustainability.",
    mitigationPlan: "EMP implementation + biodiversity offsets + green standards",
    objective: "Reinforce leadership in sustainability while mitigating environmental risks and aligning with global ESG benchmarks.",
  },
  {
    name: "Social Impact Assessment: Conducting assessments to understand social impacts of the project.",
    mitigationPlan: "Conduct SIA + integrate results into project design",
    objective: "Integrate community concerns early to design inclusive operations and reduce project-related social risks.",
  },
  {
    name: "Health and Safety Standards: Adherence to health and safety standards in project operations.",
    mitigationPlan: "Skill development + contractor support + procurement quotas",
    objective: "Ensure workforce well-being and operational continuity by upholding rigorous safety protocols and culture.",
  },
  {
    name: "Local Content Development: Initiatives to develop local content and capabilities.",
    mitigationPlan: "-", // As per your data, this one is empty.
    objective: "Strengthen national supply chains and workforce capabilities, supporting long-term operational resilience.",
  },
  {
    name: "Supply Chain Transparency: Ensuring transparency in the project's supply chain.",
    mitigationPlan: "Public procurement logs + supplier screening",
    objective: "Promote ethical procurement and trust by maintaining fair, traceable supply chain practices.",
  },
  {
    name: "Stakeholder Engagement Plans: Development and implementation of stakeholder engagement plans.",
    mitigationPlan: "Stakeholder mapping + phased engagement strategy",
    objective: "Build long-term relationships and project stability through structured, inclusive engagement.",
  },
  {
    name: "Community Investment: Investment in community development projects.",
    mitigationPlan: "Community fund + needs-based project selection",
    objective: "Drive shared value and development by aligning community support with business presence.",
  },
  {
    name: "Partnership Opportunities: Exploration of partnership opportunities with local entities.",
    mitigationPlan: "MOUs with local orgs + shared infrastructure",
    objective: "Enhance impact and efficiency through collaboration with credible local institutions.",
  },
  {
    name: "Technology Transfer: Transfer of technology and knowledge to local communities.",
    mitigationPlan: "Capacity-building + knowledge-sharing programs",
    objective: "Build local capacity and goodwill by sharing knowledge and skills aligned with project innovation.",
  },
  {
    name: "Economic Impact Studies: Conducting studies to assess the economic impacts of the project.",
    mitigationPlan: "Commission third-party EIS + share results with stakeholders",
    objective: "Inform planning and community relations with clear evidence of economic value and local benefit.",
  },
  {
    name: "Environmental Impact Assessments: Conducting assessments to understand environmental impacts.",
    mitigationPlan: "Baseline ESIA + participatory review sessions",
    objective: "Support informed decision-making and environmental compliance through robust EIAs.",
  },
  {
    name: "Social License Maintenance: Efforts to maintain social license to operate.",
    mitigationPlan: "Active listening + responsive actions + local presence",
    objective: "Sustain project legitimacy and reduce resistance through continued relationship-building and responsiveness.",
  },
  {
    name: "Public Health Programs: Implementation of programs to address public health concerns.",
    mitigationPlan: "Mobile clinics + disease prevention programs",
    objective: "Contribute to public well-being and corporate reputation by addressing health needs around operations.",
  },
  {
    name: "Community Support Services: Provision of support services to affected communities.",
    mitigationPlan: "Mental health access + social work support",
    objective: "Enhance social cohesion and resilience by investing in support services for affected populations.",
  },
  {
    name: "Crisis Management Plans: Development of plans to manage crises and emergencies.",
    mitigationPlan: "Emergency protocols + stakeholder notification systems",
    objective: "Protect people, assets, and company reputation with clear, coordinated emergency preparedness.",
  },
  {
    name: "Legal Compliance: Ensuring compliance with all applicable laws and regulations.",
    mitigationPlan: "Legal reviews + internal compliance team + regulator coordination",
    objective: "Minimize operational risk and maintain investor confidence through strict adherence to applicable laws.",
  },
  {
    name: "Sustainability Reporting: Reporting on sustainability efforts and outcomes.",
    mitigationPlan: "ESG reports + SDG alignment + independent verification",
    objective: "Demonstrate accountability and build trust through clear, verified reporting of ESG performance.",
  },
  {
    name: "Community Resilience Building: Initiatives to build resilience in local communities.",
    mitigationPlan: "Disaster preparedness + livelihood strengthening",
    objective: "Build community resilience, minimize disruptions, and protect health, ensuring safe operations and strong social license.",
  },
  {
    name: "Stakeholder Capacity Building: Programs to build the capacity of stakeholders.",
    mitigationPlan: "Training for CSOs + engagement toolkits",
    objective: "Empower stakeholders to engage meaningfully, reducing conflict and enhancing collaborative decision-making.",
  },
  {
    name: "Economic Resilience: Efforts to enhance economic resilience in local communities.",
    mitigationPlan: "Diversified livelihood support + value chain development",
    objective: "Strengthen local economies to reduce dependency, improve livelihoods, and create long-term shared value.",
  },
  {
    name: "Environmental Education: Providing education on environmental issues and sustainability.",
    mitigationPlan: "Local campaigns + school partnerships + awareness events",
    objective: "Promote environmental responsibility and reduce project-related risks through targeted education efforts.",
  },
  {
    name: "Cultural Preservation: Initiatives to preserve local cultures and traditions.",
    mitigationPlan: "Cultural mapping + heritage funding + event support",
    objective: "Preserve cultural identity to foster trust, prevent conflict, and support inclusive project development.",
  },
  {
    name: "Social Equity: Promoting social equity and inclusion in project activities.",
    mitigationPlan: "Inclusive engagement + equity-based program design",
    objective: "Advance equity and inclusion to enhance fairness, reduce social risk, and align with global ESG standards.",
  },
  {
    name: "Community Empowerment: Empowering communities to take active roles in project decisions.",
    mitigationPlan: "Co-decision platforms + local leadership support",
    objective: "Foster community ownership of decisions to improve project legitimacy and sustain long-term support.",
  },
  {
    name: "Resource Management: Sustainable management of natural resources.",
    mitigationPlan: "Resource plans + usage caps + community involvement",
    objective: "Ensure sustainable use of natural resources to reduce environmental impacts and secure operational continuity.",
  },
  {
    name: "Waste Management: Implementation of effective waste management practices.",
    mitigationPlan: "Waste segregation + disposal partnerships + training",
    objective: "Minimize waste-related risks by promoting responsible disposal and resource recovery practices.",
  },
  {
    name: "Water Conservation: Strategies for conserving water resources.",
    mitigationPlan: "Efficiency tech + reuse systems + community education",
    objective: "Protect local water supplies while enhancing efficiency and reducing operational stress.",
  },
  {
    name: "Energy Efficiency: Efforts to improve energy efficiency in operations.",
    mitigationPlan: "Audits + tech upgrades + energy-saving protocols",
    objective: "Improve operational performance and environmental outcomes through optimized energy use.",
  },
  {
    name: "Carbon Footprint Reduction: Initiatives to reduce the project's carbon footprint.",
    mitigationPlan: "Low-emission tech + offset programs + monitoring",
    objective: "Demonstrate climate responsibility while meeting regulatory and investor expectations on emissions.",
  },
  {
    name: "Biodiversity Conservation: Measures to conserve biodiversity in project areas.",
    mitigationPlan: "Habitat protection + wildlife corridors + monitoring",
    objective: "Safeguard ecosystems to maintain environmental integrity and fulfill legal and social obligations.",
  },
  {
    name: "General Public Awareness – Desire for clear and understandable updates on local industrial activities.",
    mitigationPlan: "Plain-language updates + community briefings",
    objective: "Enhance public understanding to build trust, reduce misinformation, and support long-term engagement.",
  },
  {
    name: "Transparency of Operations – Concern over how openly companies share information with the broader public.",
    mitigationPlan: "Open data policy + live dashboards + tours",
    objective: "Promote operational accountability and transparency to strengthen stakeholder confidence.",
  },
  {
    name: "Reputation of the Company – Perceptions formed from social media, news, or word-of-mouth.",
    mitigationPlan: "Media engagement + community presence + prompt response",
    objective: "Strengthen corporate reputation to increase resilience, stakeholder support, and brand value.",
  },
  {
    name: "Access to Public Information – Ability to find information on environmental and social impacts of the project.",
    mitigationPlan: "Website + info centers + proactive disclosure",
    objective: "Ensure public access to key information to support informed dialogue and uphold good governance.",
  },
  {
    name: "Media Influence – Local media may be concerned about access to interviews or reporting opportunities.",
    mitigationPlan: "Open access policy + regular press briefings",
    objective: "Ensure equitable media access to foster balanced reporting and strengthen public trust, enhancing media relationships and brand credibility.",
  },
  {
    name: "Freedom of Expression – Civil liberties around voicing opinions or criticism of oil & gas projects.",
    mitigationPlan: "Respect civil rights + safe engagement spaces",
    objective: "Protect and respect civil liberties to uphold credibility and foster open community dialogue, reducing legal risks and strengthening social license.",
  },
  {
    name: "Educational Content – Interest in using project-related topics in academic or vocational teaching.",
    mitigationPlan: "Develop modules + school visits + teacher resources",
    objective: "Promote education through curriculum-relevant content to enhance local knowledge and industry understanding, building goodwill and nurturing future talent.",
  },
  {
    name: "Public Safety Perception – General concerns about explosions, spills, or other industrial risks.",
    mitigationPlan: "Public drills + safety briefings + incident transparency",
    objective: "Reinforce public safety through clear communication and visible risk management practices, reducing panic and protecting operational stability.",
  },
  {
    name: "Environmental Image – Worries about the industry’s overall contribution to pollution or climate change.",
    mitigationPlan: "Green initiatives + verified ESG reporting + education",
    objective: "Improve environmental image by demonstrating proactive sustainability and pollution prevention efforts, attracting ESG-conscious investors and boosting reputation.",
  },
  {
    name: "Social Inclusion – Ensuring that non-direct stakeholders are not excluded or ignored.",
    mitigationPlan: "Expand stakeholder map + outreach to indirect groups",
    objective: "Promote inclusive engagement to ensure all voices, including indirect stakeholders, are acknowledged and valued, reducing social risk and strengthening community support.",
  },
  {
    name: "Youth Engagement – Students and young people may want insight into career or learning opportunities.",
    mitigationPlan: "Career talks + innovation labs + school partnerships",
    objective: "Inspire youth through accessible education and career pathways that link to project development, supporting workforce development and future recruitment.",
  },
  {
    name: "Cultural Sensitivity in Branding – Use of local culture, language, or imagery in company branding.",
    mitigationPlan: "Local review + co-designed materials + respectful language",
    objective: "Respect cultural identity in branding to build local affinity and avoid cultural insensitivity, improving brand acceptance and avoiding reputational harm.",
  },
  {
    name: "Corporate Ethics – Public interest in the company's ethics, anti-corruption policies, and labor standards.",
    mitigationPlan: "Ethics policy + anti-corruption training + whistleblower access",
    objective: "Demonstrate ethical integrity through transparent practices and responsible corporate behavior, increasing investor confidence and ESG ratings.",
  },
  {
    name: "Fake News / Misinformation – Concerns about the spread of incorrect or misleading information.",
    mitigationPlan: "Rapid response team + verified info hub + media partners",
    objective: "Combat misinformation through timely, accurate, and accessible public communication, protecting reputation and ensuring public understanding.",
  },
  {
    name: "Digital Access – Ability to access company information through online platforms or social media.",
    mitigationPlan: "Mobile-friendly site + updates via social media + SMS alerts",
    objective: "Enhance digital access to company updates to ensure transparency and stakeholder reach, aligning with modern communication norms and increasing engagement.",
  },
  {
    name: "Participation Fatigue – Stakeholders feel overloaded or ignored by too many consultations with no clear outcomes.",
    mitigationPlan: "Streamlined consultation + feedback loops + visible outcomes",
    objective: "Prevent engagement fatigue by streamlining consultations and demonstrating how feedback informs action, improving stakeholder trust and efficiency.",
  },
  {
    name: "Environmental Noise – Worries about hearing project activities even if not directly impacted.",
    mitigationPlan: "Monitoring + acoustic barriers + schedule adjustment",
    objective: "Minimize noise impact to preserve local quality of life and reduce annoyance from operations, maintaining good neighbor relations and regulatory compliance.",
  },
  {
    name: "Light Pollution – Concerns about visible impact of lighting from facilities.",
    mitigationPlan: "Shielded lighting + timing controls + community input",
    objective: "Reduce light pollution to maintain nighttime visibility and minimize ecological and community disruption, supporting environmental goals and local goodwill.",
  },
  {
    name: "Landscape Impact – Perception of visual pollution from industrial development.",
    mitigationPlan: "Design blending + restoration plan + visual buffers",
    objective: "Manage visual impact of infrastructure to respect local landscapes and reduce aesthetic concerns, increasing project acceptance and minimizing opposition.",
  },
  {
    name: "Corporate Visibility – Too much (or too little) visibility in public spaces may raise suspicion.",
    mitigationPlan: "Balanced branding + public presence strategy",
    objective: "Balance corporate presence in public spaces to avoid perceptions of intrusion or detachment, reinforcing brand trust and aligning visibility with local expectations.",
  },
  {
    name: "Public Events Sponsorship – Interest in support for community sports, education, or festivals.",
    mitigationPlan: "Transparent criteria + local event support calendar",
    objective: "Support public events sponsorship to strengthen community ties and enhance brand goodwill through visible social investment.",
  },
  {
    name: "Perceived Favoritism – Belief that the company supports certain groups or individuals unfairly.",
    mitigationPlan: "Equitable distribution + oversight panel",
    objective: "Address perceived favoritism by ensuring transparent and equitable support, fostering trust and reducing reputational risk.",
  },
  {
    name: "Human Rights Alignment – Whether the company’s operations respect broad human rights values.",
    mitigationPlan: "Policy alignment + training + third-party monitoring",
    objective: "Align operations with human rights principles to safeguard community well-being and improve investor confidence.",
  },
  {
    name: "ESG Reporting Accessibility – Availability of simplified sustainability reports for non-expert audiences.",
    mitigationPlan: "Visual summaries + infographics + translations",
    objective: "Make ESG reporting accessible and understandable to build stakeholder trust and meet disclosure expectations efficiently.",
  },
  {
    name: "Support for Local Media – Fair access to updates and interviews for local journalists or bloggers.",
    mitigationPlan: "Media briefings + access days + press materials",
    objective: "Support local media with fair access to information, strengthening partnerships and encouraging balanced coverage.",
  },
  {
    name: "Trust in Corporate Communications – Whether official communications are believed or seen as propaganda.",
    mitigationPlan: "Fact-based messaging + consistent follow-up",
    objective: "Build trust in corporate communications through transparency and consistency, reducing skepticism and enhancing credibility.",
  },
  {
    name: "Language Inclusion – Availability of public updates in local dialects or languages.",
    mitigationPlan: "Materials in local dialects + interpreters at events",
    objective: "Provide public updates in local languages to increase inclusivity, understanding, and stakeholder engagement.",
  },
  {
    name: "Community Visibility – Whether local voices are featured or represented in public-facing materials.",
    mitigationPlan: "Local voices in media + photo/video stories",
    objective: "Feature local voices in public materials to validate community perspectives and improve project acceptance.",
  },
  {
    name: "Involvement in Volunteering – Desire to see or participate in corporate volunteer programs.",
    mitigationPlan: "Volunteer programs + community invitations",
    objective: "Promote involvement in volunteering programs to boost community goodwill and enhance employee engagement.",
  },
  {
    name: "Environmental Curiosity – General interest in how the project affects flora, fauna, or landscape.",
    mitigationPlan: "Site tours + ecology talks + school workshops",
    objective: "Address environmental curiosity by transparently sharing impacts, fostering stakeholder support and reducing rumors.",
  },
  {
    name: "Pipeline Route Conflicts – Objections from landowners or communities over routing through agricultural, residential, or ecologically sensitive areas.",
    mitigationPlan: "Early routing consultation + alternatives review",
    objective: "Resolve pipeline route conflicts through early, inclusive consultation, minimizing delays and legal challenges.",
  },
  {
    name: "Oil Spill Response Capability – Concerns about inadequate local preparedness or capacity for marine/land-based spill events.",
    mitigationPlan: "Local training + pre-positioned kits + drills",
    objective: "Demonstrate oil spill response capability to reassure stakeholders, reduce liability, and protect company reputation.",
  },
  {
    name: "Emergency Evacuation Plans – Community fear of unclear or untested emergency evacuation procedures.",
    mitigationPlan: "Joint planning + public maps + simulation",
    objective: "Clarify and regularly test emergency evacuation plans to alleviate community fears and enhance operational preparedness and resilience.",
  },
  {
    name: "Involuntary Resettlement Processes – Complaints about unfair or opaque relocation and compensation schemes.",
    mitigationPlan: "Transparent RAP + legal support + appeals process",
    objective: "Implement transparent, fair resettlement processes to reduce grievances and protect the company’s social license to operate.",
  },
  {
    name: "Indigenous Consent (FPIC) – Lack of proper Free, Prior, and Informed Consent for projects on customary land.",
    mitigationPlan: "FPIC process + third-party verification",
    objective: "Secure Free, Prior, and Informed Consent (FPIC) with indigenous communities to build trust and prevent costly legal or social conflicts.",
  },
  {
    name: "Community-Contractor Misconduct – Misbehavior or misconduct by contractors causing tension or reputational damage.",
    mitigationPlan: "Code of conduct + grievance path + joint review",
    objective: "Enforce strict contractor conduct standards to minimize community tensions and protect corporate reputation.",
  },
  {
    name: "Community Safety Near Terminals or Refineries – Risk perception in urban or peri-urban populations near processing sites.",
    mitigationPlan: "Urban safety buffers + public briefings",
    objective: "Address safety concerns near terminals and refineries through proactive communication, reducing public anxiety and regulatory scrutiny.",
  },
  {
    name: "Host-Migrant Labor Tensions – Conflicts between local and migrant workers due to cultural or economic friction.",
    mitigationPlan: "Cultural sensitivity training + shared grievance access",
    objective: "Manage host-migrant labor relations to foster workplace harmony and improve productivity.",
  },
  {
    name: "Land Access Restrictions – Concerns about blocked routes, farmland access, or fishing zones due to security or fencing.",
    mitigationPlan: "Route signage + farming/fishing access dialogue",
    objective: "Ensure unimpeded land and resource access to maintain community goodwill and avoid operational disruptions.",
  },
  {
    name: "Accidents or Explosions Impacting Public Safety – Historic or feared incidents resulting in trust breakdown.",
    mitigationPlan: "Public alerts + incident reports + outreach",
    objective: "Prevent accidents and explosions through rigorous safety measures, safeguarding public trust and minimizing liabilities.",
  },
  {
    name: "Local Contractor Payment Delays – Complaints from regional SMEs about late or unfair payments by subcontractors.",
    mitigationPlan: "Contract enforcement + payment timelines",
    objective: "Resolve payment delays to local contractors promptly, strengthening supplier relationships and local economic benefits.",
  },
  {
    name: "Union Representation Access – Perceived barriers to organizing or collective bargaining within contracted or outsourced labor groups.",
    mitigationPlan: "Labor dialogue + neutral access facilitation",
    objective: "Guarantee union representation access to uphold labor rights and reduce industrial disputes.",
  },
  {
    name: "Third-Party Safety Standards – Concerns that subcontractors fail to meet company or legal safety benchmarks.",
    mitigationPlan: "Contractor audits + safety onboarding",
    objective: "Maintain third-party safety compliance to protect workers, reduce accidents, and ensure legal conformity.",
  },
  {
    name: "Lack of Skill-Building Programs – Disappointment with absence of structured training to elevate local technical capabilities.",
    mitigationPlan: "Partner with polytechnics + apprenticeship tracks",
    objective: "Develop skill-building programs for local workers to enhance workforce quality and reduce dependence on external hires.",
  },
  {
    name: "Absence from Regional Planning Dialogues – Feeling excluded from district- or province-level energy strategy sessions.",
    mitigationPlan: "Join forums + government advocacy",
    objective: "Engage actively in regional planning dialogues to influence policy and demonstrate community commitment.",
  },
  {
    name: "Over-Reliance on External Experts – Concerns that consultants from outside the region dominate the technical or social assessments.",
    mitigationPlan: "Local advisor inclusion + capacity transfer",
    objective: "Balance use of external experts with local input to build credibility and foster inclusive project assessments.",
  },
  {
    name: "Environmental Monitoring Independence – Doubts about who conducts or validates EIAs, ESMPs, or biodiversity reviews.",
    mitigationPlan: "Third-party validation + publish raw data",
    objective: "Ensure independent environmental monitoring to build credibility and meet regulatory and stakeholder expectations.",
  },
  {
    name: "Project Branding vs. Reality Gap – Claims that the CSR or ESG communication is overstated or misleading.",
    mitigationPlan: "Ground-truthing CSR claims + transparent updates",
    objective: "Align project branding with on-the-ground realities to maintain trust and avoid reputational damage.",
  },
  {
    name: "Job Quality Concerns – Employment opportunities exist but involve poor conditions or temporary contracts.",
    mitigationPlan: "Improve contracts + set labor standards",
    objective: "Improve job quality to enhance employee satisfaction, reduce turnover, and strengthen workforce stability.",
  },
  {
    name: "Delays in Grievance Redress – Frustration with non-responsive or inaccessible grievance mechanisms.",
    mitigationPlan: "Grievance log + tracking + public report-back",
    objective: "Streamline grievance redress mechanisms to increase responsiveness, build trust, and prevent escalation.",
  },
  {
    name: "Public Misunderstanding of O&G Terms – Technical jargon in reports or public meetings limits general understanding.",
    mitigationPlan: "Glossaries + info videos + simple presentations",
    objective: "Simplify technical communication to improve public understanding and foster informed stakeholder engagement.",
  },
  {
    name: "Limited Involvement in Transparency Forums – Citizens unaware or uninformed about extractive transparency mechanisms (e.g., EITI).",
    mitigationPlan: "Awareness campaigns + local forums",
    objective: "Increase citizen involvement in transparency forums to boost accountability and community confidence.",
  },
  {
    name: "Misalignment with Green Public Expectations – Environmentalists or youth groups see the project as outdated or climate-harming.",
    mitigationPlan: "Just transition plan + climate adaptation",
    objective: "Address environmental concerns proactively to align with public expectations and improve social license.",
  },
  {
    name: "Perception of Corporate Greenwashing – Social media backlash over claimed “sustainability” without clear proof.",
    mitigationPlan: "Engagement + corrections + digital listening",
    objective: "Prevent perceptions of greenwashing by providing clear evidence of sustainability efforts, protecting reputation.",
  },
  {
    name: "Misinformation from Social Media Influencers – Unverified claims can rapidly influence public sentiment.",
    mitigationPlan: "-",
    objective: "Counter misinformation from social media influencers with accurate, timely information to maintain positive public sentiment.",
  },
  {
    name: "Exclusion of Rural Voices – Remote villages may feel neglected even if not directly impacted.",
    mitigationPlan: "Rural outreach team + local consultation points",
    objective: "Include rural voices in engagement to ensure equitable representation and reduce feelings of neglect.",
  },
  {
    name: "Unused CSR Infrastructure – Public facilities built under CSR (e.g. clinics, sports halls) are underused due to poor planning.",
    mitigationPlan: "Co-design + maintenance support + user training",
    objective: "Optimize use of CSR infrastructure through community input to maximize benefits and avoid resource wastage.",
  },
  {
    name: "Lack of Civil Society Watchdog Access – NGOs or watchdog groups feel excluded from data or field access.",
    mitigationPlan: "Site access policy + observer roles",
    objective: "Facilitate civil society watchdog access to promote transparency and reinforce stakeholder trust.",
  },
  {
    name: "Youth Disengagement – Younger generations see little role for themselves in consultation or benefit processes.",
    mitigationPlan: "Youth inclusion strategy + online engagement",
    objective: "Engage youth meaningfully to renew interest and participation, ensuring sustainability of engagement efforts.",
  },
  {
    name: "Concerns Over AI/Drone Surveillance – Rising suspicion of privacy invasion by new tech used for environmental or security monitoring.",
    mitigationPlan: "Public disclosure + privacy policy + tech demo days",
    objective: "Address concerns about AI/drone surveillance by communicating safeguards, preserving privacy, and maintaining social acceptance.",
  },
];

mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB")
  .then(async () => {
    console.log("MongoDB connected (KeyConcern seeder)");

    await KeyConcern.deleteMany();
    await KeyConcern.insertMany(keyConcernsData);

    console.log("Key Concerns seeded successfully");
    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });


