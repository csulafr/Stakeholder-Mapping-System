// seeders/engagementStrategySeeder.js
import mongoose from "mongoose";
import EngagementStrategy from "../models/engagementStrategyModel.js";

const engagementStrategies = [
  { name: "Manage legal/regulatory risk, align with national development priorities, maintain strategic alignment" },
  { name: "Co-design social and environmental impact mitigation measures with communities" },
  { name: "Build and maintain social license to operate through continuous dialogue" },
  { name: "Identify and address community grievances early via accessible mechanisms" },
  { name: "Facilitate community capacity building and skills development programs" },
  { name: "Collaborate with local governments on infrastructure and service improvements" },
  { name: "Promote transparency and trust through regular disclosure of project information" },
  { name: "Align stakeholder expectations with project capabilities and limitations" },
  { name: "Engage workers and labor representatives to promote workplace safety and fair labor practices" },
  { name: "Support local economic development by increasing local content and procurement" },
  { name: "Strengthen environmental stewardship through joint monitoring and reporting" },
  { name: "Address and mitigate human rights concerns proactively" },
  { name: "Engage Indigenous Peoples respectfully and recognize their rights and customs" },
  { name: "Foster partnerships with NGOs to co-deliver social and environmental programs" },
  { name: "Monitor evolving stakeholder perceptions and adapt engagement approaches accordingly" },
  { name: "Promote gender equality and inclusive participation in engagement processes" },
  { name: "Manage and reduce operational risks through stakeholder early-warning inputs" },
  { name: "Facilitate conflict resolution and mediate disputes between project and communities" },
  { name: "Encourage stakeholder participation in biodiversity conservation initiatives" },
  { name: "Support health and safety awareness campaigns in local communities" },
  { name: "Align stakeholder engagement with ESG reporting and corporate sustainability goals" },
  { name: "Collaborate with academic institutions for research and innovation partnerships" },
  { name: "Build resilience in local communities against environmental and economic shocks" },
  { name: "Enable stakeholder input into emergency preparedness and response planning" },
  { name: "Advocate for fair compensation and resettlement programs when needed" },
  { name: "Promote cultural heritage preservation in project areas" },
  { name: "Strengthen government relations to secure project approvals and permits" },
  { name: "Support local small and medium enterprises (SMEs) through capacity-building and contracts" },
  { name: "Share project benefits equitably across stakeholder groups" },
  { name: "Build awareness on environmental risks and promote responsible behaviors" },
  { name: "Facilitate access to information via digital platforms and community centers" },
  { name: "Align engagement timing with cultural and religious events to maximize participation" },
  { name: "Use stakeholder feedback to improve project design and operational practices" },
  { name: "Collaborate with media to ensure accurate and balanced information dissemination" },
  { name: "Develop joint initiatives to improve water, sanitation, and health services" },
  { name: "Promote corporate social responsibility projects aligned with community priorities" },
  { name: "Engage stakeholders in monitoring compliance with environmental standards" },
  { name: "Encourage ethical business practices among suppliers and contractors" },
  { name: "Support workforce diversity and inclusion through targeted engagement" },
  { name: "Build stakeholder resilience through climate adaptation initiatives" },
  { name: "Engage youth groups to foster future community leadership and awareness" },
  { name: "Facilitate multi-stakeholder forums for shared problem-solving and innovation" },
  { name: "Promote sustainable land use planning in collaboration with local authorities" },
  { name: "Encourage stakeholder participation in grievance mechanism design and review" },
  { name: "Monitor and respond to emerging social or environmental issues promptly" },
  { name: "Build trust with transparent reporting on environmental incidents and corrective actions" },
  { name: "Encourage dialogue on energy transition and sustainability challenges" },
  { name: "Facilitate cross-sector collaboration on regional development goals" },
  { name: "Support continuous improvement of stakeholder engagement processes through lessons learned and best practice sharing" },
  { name: "Ensure strict compliance with offshore and onshore safety and environmental standards" },
  { name: "Engage marine and fisheries communities affected by offshore operations" },
  { name: "Implement flare reduction and emissions monitoring programs with stakeholder input" },
  { name: "Collaborate with regulators on decommissioning and site rehabilitation planning" },
  { name: "Foster dialogue on pipeline safety and community preparedness along rights-of-way" },
  { name: "Address concerns about seismic surveys and underwater noise impacts on marine life" },
  { name: "Support alternative livelihood programs for communities affected by reduced fishing or farming access" },
  { name: "Engage stakeholders in monitoring water usage and contamination risks from drilling activities" },
  { name: "Promote transparency on oil spill prevention and response capabilities" },
  { name: "Work with local health agencies to manage risks related to chemical exposure and pollution" },
  { name: "Facilitate community-based environmental monitoring programs near drilling sites" },
  { name: "Collaborate with academic and technical institutions on innovation in clean energy transitions" },
  { name: "Engage local labor forces in skills training specific to the O&G industry’s technological needs" },
  { name: "Support women’s participation in technical and managerial roles within O&G projects" },
  { name: "Implement joint safety drills with community emergency responders and security forces" },
  { name: "Communicate clearly on project timelines and potential disruptions to local livelihoods" },
  { name: "Develop stakeholder-specific communication protocols for sensitive exploration activities" },
  { name: "Engage with artisanal mining communities potentially impacted by upstream operations" },
  { name: "Facilitate stakeholder input on social investment priorities such as education and healthcare" },
  { name: "Support multi-stakeholder initiatives to improve regional air and water quality" }
];

mongoose
  .connect("mongodb://127.0.0.1:27017/stakeholderDB")
  .then(async () => {
    console.log("MongoDB connected (EngagementStrategy)");

    await EngagementStrategy.deleteMany();
    await EngagementStrategy.insertMany(engagementStrategies);

    console.log("Engagement strategies seeded successfully");
    process.exit();
  })
  .catch((err) => {
    console.error("Seeding error:", err);
    process.exit(1);
  });

