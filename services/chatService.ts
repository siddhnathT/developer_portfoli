import { PERSONAL_INFO, EXPERIENCE, PROJECTS, SKILLS, EDUCATION, CERTIFICATIONS } from '../constants';

// Helper to simulate network delay for a more natural feel
const simulateDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const sendMessageToBot = async (message: string): Promise<string> => {
  await simulateDelay(600); // Small delay to feel like "thinking"
  
  const lowerMsg = message.toLowerCase();

  // 1. Greetings
  if (lowerMsg.match(/\b(hi|hello|hey|greetings|sup)\b/)) {
    return `Hello! I'm ${PERSONAL_INFO.name}'s AI assistant. Ask me about my skills, projects, experience, or education!`;
  }

  // 2. Skills
  if (lowerMsg.includes('skill') || lowerMsg.includes('stack') || lowerMsg.includes('technolog')) {
    const topSkills = SKILLS.slice(0, 3).map(s => `${s.category}: ${s.items.join(', ')}`).join('\n- ');
    return `Here are some of my key skills:\n- ${topSkills}\n\nI'm also proficient in many other areas!`;
  }

  // 3. Projects
  if (lowerMsg.includes('project') || lowerMsg.includes('work') || lowerMsg.includes('built')) {
    const projectNames = PROJECTS.map(p => p.title).join(', ');
    return `I've worked on several exciting projects, including: ${projectNames}. \n\nWhich one would you like to know more about?`;
  }

  // 4. Experience
  if (lowerMsg.includes('experience') || lowerMsg.includes('job') || lowerMsg.includes('career')) {
    const latestRole = EXPERIENCE[0];
    return `I currently work as a ${latestRole.role} at ${latestRole.company}. Before that, I was at ${EXPERIENCE[1].company}. \n\nWould you like full details on my work history?`;
  }

  // 5. Education
  if (lowerMsg.includes('education') || lowerMsg.includes('study') || lowerMsg.includes('degree') || lowerMsg.includes('university')) {
    const latestEdu = EDUCATION[0];
    return `I am currently pursuing a ${latestEdu.degree} at ${latestEdu.institution}. I also hold a ${EDUCATION[1].degree}.`;
  }

  // 6. Contact
  if (lowerMsg.includes('contact') || lowerMsg.includes('email') || lowerMsg.includes('reach')) {
    return `You can reach me at ${PERSONAL_INFO.email}. I'm also on LinkedIn!`;
  }

  // 7. About / Bio
  if (lowerMsg.includes('about') || lowerMsg.includes('who are you') || lowerMsg.includes('bio')) {
    return PERSONAL_INFO.bio;
  }

  // Fallback
  return "I'm not sure about that, but I can tell you about my skills, projects, experience, or education. What would you like to know?";
};
