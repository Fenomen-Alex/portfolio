import { Component, For } from 'solid-js';
import { STRATEGIC_CAREER_DATA } from '../store/careerData';

type Props = {
  onClose: () => void;
};

const ResumeModal: Component<Props> = (props) => (
  <div class="absolute inset-0 flex items-center justify-center bg-black/70 z-50">
    <div class="bg-slate-800 rounded-lg p-6 max-w-2xl max-h-[80vh] overflow-y-auto mx-4">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-2xl font-bold font-mono text-cyan-400">Senior Fullstack Engineer</h2>
        <button
          class="px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition-colors text-sm font-mono"
          onClick={() => props.onClose()}
        >
          Close
        </button>
      </div>

      <For each={STRATEGIC_CAREER_DATA}>
        {(era) => (
          <div class="mb-6">
            <h3 class="text-lg font-semibold text-blue-400 font-mono">
              {era.companyName}{' '}
              <span class="text-sm text-slate-400 font-mono">({era.timeframe})</span>
            </h3>
            <p class="text-sm text-slate-300 mb-1 font-mono">{era.roleTitle}</p>
            <div class="flex flex-wrap gap-1 mb-2">
              <For each={era.globalInfrastructure}>
                {(infra) => (
                  <span class="text-xs bg-slate-700 px-2 py-0.5 rounded font-mono">{infra}</span>
                )}
              </For>
            </div>
            <For each={era.projects}>
              {(project) => (
                <div class="ml-4 mb-3 border-l-2 border-slate-600 pl-3">
                  <p class="font-medium font-mono">{project.title}</p>
                  <p class="text-sm text-slate-300 font-mono">
                    {project.role} - {project.duration}
                  </p>
                  <div class="flex flex-wrap gap-1 mt-1">
                    <For each={project.techStack}>
                      {(tech) => (
                        <span class="text-xs bg-slate-700 px-1.5 py-0.5 rounded text-slate-300 font-mono">
                          {tech}
                        </span>
                      )}
                    </For>
                  </div>
                  <ul class="list-disc list-inside mt-1 text-sm text-slate-300 font-mono">
                    <For each={project.achievements}>
                      {(achievement) => <li>{achievement}</li>}
                    </For>
                  </ul>
                </div>
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  </div>
);

export default ResumeModal;
