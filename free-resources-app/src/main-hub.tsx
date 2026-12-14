import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import ResourcesHubApp from './ResourcesHubApp';
import './styles/page.css';

const container = document.getElementById('root');
if (container) {
  hydrateRoot(
    container,
    <StrictMode>
      <ResourcesHubApp />
    </StrictMode>
  );
}
