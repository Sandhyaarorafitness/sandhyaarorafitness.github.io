import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import StrengthPlanApp from './StrengthPlanApp';
import ResourcesHubApp from './ResourcesHubApp';

export function render(target: 'diet' | 'strength' | 'hub' = 'diet'): string {
  if (target === 'strength') {
    return renderToString(
      <StrictMode>
        <StrengthPlanApp />
      </StrictMode>
    );
  }
  if (target === 'hub') {
    return renderToString(
      <StrictMode>
        <ResourcesHubApp />
      </StrictMode>
    );
  }
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
