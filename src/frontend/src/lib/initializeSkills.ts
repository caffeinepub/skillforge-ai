import { INITIAL_SKILLS } from './skillData';
import type { backendInterface } from '../backend';

export async function initializeSkills(actor: backendInterface) {
  try {
    // Check if skills already exist
    const existingSkills = await actor.getAllSkills();
    
    if (existingSkills.length === 0) {
      console.log('Initializing skills database...');
      
      // Create all initial skills
      for (const skill of INITIAL_SKILLS) {
        await actor.createSkill(skill);
      }
      
      console.log(`Successfully initialized ${INITIAL_SKILLS.length} skills`);
    }
  } catch (error) {
    console.error('Error initializing skills:', error);
  }
}
