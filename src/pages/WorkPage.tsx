import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projects, getProjectBySlug } from '../data/projects';
import type { Project } from '../types/project';
import { CheckerboardGallery } from '../components/portfolio/CheckerboardGallery';
import { ProjectDetailModal } from '../components/portfolio/ProjectDetailModal';

export const WorkPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Sync state with URL search param "?project=slug"
  useEffect(() => {
    const projectSlug = searchParams.get('project');
    if (projectSlug) {
      const found = getProjectBySlug(projectSlug);
      if (found) {
        setSelectedProject(found);
      }
    } else {
      setSelectedProject(null);
    }
  }, [searchParams]);

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
    setSearchParams({ project: project.slug });
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    setSearchParams({});
  };

  return (
    <div className="w-full h-full bg-black text-text-primary overflow-hidden">
      {/* Immersive 2-Row Checkerboard Gallery */}
      <CheckerboardGallery
        projects={projects}
        onSelectProject={handleOpenProject}
      />

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          allProjects={projects}
          onClose={handleCloseProject}
          onSelectProject={handleOpenProject}
        />
      )}
    </div>
  );
};

export default WorkPage;
