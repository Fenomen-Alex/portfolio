import { describe, it, expect } from 'vitest';
import { CAREER_DATA_MATRIX } from '../../src/store/careerData';

describe('CareerData', () => {
  it('should have all 5 career eras', () => {
    expect(CAREER_DATA_MATRIX.length).toBe(5);
  });

  it('should have Freelance, BandaPixels, Mindswitch, Gen-AI, and Beetechy', () => {
    const employers = CAREER_DATA_MATRIX.map(e => e.employer);
    expect(employers).toContain('Freelance');
    expect(employers).toContain('BandaPixels');
    expect(employers).toContain('Mindswitch');
    expect(employers).toContain('Undisclosed (Gen-AI Startup)');
    expect(employers).toContain('Beetechy LLC');
  });

  it('each era should have at least one project', () => {
    for (const era of CAREER_DATA_MATRIX) {
      expect(era.projects.length).toBeGreaterThan(0);
    }
  });

  it('each project should have required fields', () => {
    for (const era of CAREER_DATA_MATRIX) {
      for (const project of era.projects) {
        expect(project.id).toBeTruthy();
        expect(project.title).toBeTruthy();
        expect(project.role).toBeTruthy();
        expect(project.duration).toBeTruthy();
        expect(project.techStack.length).toBeGreaterThan(0);
        expect(project.metrics.length).toBeGreaterThan(0);
        expect(project.narrative).toBeTruthy();
      }
    }
  });

  it('BandaPixels should have 7 projects', () => {
    const bp = CAREER_DATA_MATRIX.find(e => e.id === 'era-bandapixels');
    expect(bp).toBeDefined();
    expect(bp!.projects.length).toBe(7);
  });
});
