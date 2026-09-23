import React from 'react';

const btn = 'px-5 py-2.5 rounded-full text-sm transition-colors';

// External "Live Site" / "Code" buttons for project detail pages
const ProjectLinks = ({ liveUrl, liveLabel = 'Live Site', repoUrl }) => (
  <>
    {liveUrl && (
      <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-gold text-night hover:bg-white`}>
        {liveLabel} ↗
      </a>
    )}
    {repoUrl && (
      <a href={repoUrl} target="_blank" rel="noopener noreferrer" className={`${btn} border border-ink/25 hover:border-gold hover:text-gold`}>
        Code ↗
      </a>
    )}
  </>
);

export default ProjectLinks;
