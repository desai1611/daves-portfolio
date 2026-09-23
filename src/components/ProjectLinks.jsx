import React from 'react';

// External "Live Site" / "Code" buttons, shared by project cards and detail pages
const ProjectLinks = ({ liveUrl, liveLabel = 'Live Site', repoUrl }) => (
  <>
    {liveUrl && (
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-space font-bold text-brand-green border border-brand-green/40 px-4 py-2 rounded-md hover:bg-brand-green/10 transition-colors"
      >
        {liveLabel} ↗
      </a>
    )}
    {repoUrl && (
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-space font-bold text-brand-green border border-brand-green/40 px-4 py-2 rounded-md hover:bg-brand-green/10 transition-colors"
      >
        Code ↗
      </a>
    )}
  </>
);

export default ProjectLinks;
