import { describe, it, expect } from 'vitest';
import { STRATEGIC_CAREER_DATA } from '../../src/store/careerData';

describe('CareerData', () => {
  it('should have all 5 career eras', () => {
    expect(STRATEGIC_CAREER_DATA.length).toBe(5);
  });

  it('should have all employer names', () => {
    const employers = STRATEGIC_CAREER_DATA.map((e) => e.companyName);
    expect(employers).toContain('BandaPixels');
    expect(employers).toContain('Freelance / MindSwitch');
    expect(employers).toContain('Undisclosed Gen-AI Startup');
    expect(employers).toContain('Beetechy LLC');
    expect(employers).toContain('Agentic AI Engineering');
  });

  it('each era should have at least one project', () => {
    for (const era of STRATEGIC_CAREER_DATA) {
      expect(era.projects.length).toBeGreaterThan(0);
    }
  });

  it('each project should have gameplayMechanics with landmarkGraphic', () => {
    for (const era of STRATEGIC_CAREER_DATA) {
      for (const project of era.projects) {
        expect(project.gameplayMechanics).toBeDefined();
        expect(project.gameplayMechanics.landmarkGraphic).toBeTruthy();
        expect(project.achievements.length).toBeGreaterThan(0);
      }
    }
  });

  it('BandaPixels should have 7 projects', () => {
    const bp = STRATEGIC_CAREER_DATA.find((e) => e.id === 'era-bandapixels');
    expect(bp).toBeDefined();
    expect(bp!.projects.length).toBe(7);
  });
});
