import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import StrengthPlanApp from './StrengthPlanApp';
import './styles/page.css';

const container = document.getElementById('root');
if (container) {
  hydrateRoot(
    container,
    <StrictMode>
      <StrengthPlanApp />
    </StrictMode>
  );
}
