import { useEffect, useState } from 'react';
import { FiBox, FiLayers, FiPlay, FiRotateCcw, FiSquare } from 'react-icons/fi';
import EngineeringDrawing from '../EngineeringDrawing/EngineeringDrawing';
import { platformLayers } from '../EngineeringDrawing/platformLayers';

const traceSteps = [
  { layer: 'gateway', title: 'GET /projects', detail: 'The gateway accepts the request.' },
  { layer: 'service', title: 'Fetch projects', detail: 'The service asks for the project list.' },
  { layer: 'cache', title: 'Cache miss', detail: 'No cached list is available.' },
  { layer: 'storage', title: 'Read records', detail: 'Storage returns the saved projects.' },
  { layer: 'cache', title: 'Cache filled', detail: 'The list is ready for the next request.' },
  { layer: 'service', title: 'Build response', detail: 'The service formats the list as JSON.' },
  { layer: 'gateway', title: '200 OK', detail: 'The gateway returns the project list.' },
];
const STEP_MS = 1050;

export default function PlatformExplorer() {
  const [exploded, setExploded] = useState(true);
  const [selected, setSelected] = useState('gateway');
  const [stepIndex, setStepIndex] = useState(null);
  const step = traceSteps[stepIndex];
  const running = Boolean(step) && stepIndex < traceSteps.length - 1;
  const activeLayer = step?.layer ?? selected;
  const layer = platformLayers[activeLayer];

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => setStepIndex(stepIndex + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, stepIndex]);

  function inspectLayer(id) {
    setSelected(id);
    setStepIndex(null);
  }

  function tiltDrawing(event) {
    if (event.pointerType !== 'mouse') return;
    const canvas = event.currentTarget;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    canvas.style.setProperty('--tilt-x', `${-y * 9}deg`);
    canvas.style.setProperty('--tilt-y', `${x * 12}deg`);
  }

  return (
    <figure className="blueprint" style={{ '--signal': layer.color }}>
      <figcaption className="blueprint-bar">
        <span><FiLayers aria-hidden="true" />Platform architecture</span>
        <span className="drawing-type">Request simulator</span>
      </figcaption>
      <div className="blueprint-canvas" onPointerMove={tiltDrawing} onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--tilt-x');
        currentTarget.style.removeProperty('--tilt-y');
      }}>
        <div className="blueprint-stage">
          <EngineeringDrawing variant="platform" exploded={exploded} activeLayer={activeLayer}
            traceFrom={stepIndex > 0 ? traceSteps[stepIndex - 1].layer : undefined} onSelectLayer={inspectLayer} />
          <div role="group" aria-label="Inspect a platform layer">
            {Object.entries(platformLayers).map(([id, item]) => (
              <button key={id} type="button" className={`layer-label label-${item.side}`}
                style={{ '--layer-color': item.color, top: `${(item.labelY + (exploded ? 0 : item.fold)) / 378 * 100}%` }}
                aria-pressed={id === activeLayer} onClick={() => inspectLayer(id)}>
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="blueprint-panel">
        <div className="blueprint-readout" role="status" aria-live="polite" aria-atomic="true">
          <strong>{step?.title ?? layer.name}</strong>
          <span>{step?.detail ?? layer.description}</span>
        </div>
        <div className="blueprint-actions">
          <div className="drawing-controls" role="group" aria-label="Architecture diagram view">
            <button type="button" onClick={() => setExploded(true)} aria-pressed={exploded}><FiLayers aria-hidden="true" />Exploded</button>
            <button type="button" onClick={() => setExploded(false)} aria-pressed={!exploded}><FiBox aria-hidden="true" />Assembled</button>
          </div>
          <button type="button" className="trace-trigger" onClick={() => running ? inspectLayer(activeLayer) : setStepIndex(0)}>
            {running ? <FiSquare /> : step ? <FiRotateCcw /> : <FiPlay />}
            {running ? 'Stop trace' : step ? 'Replay trace' : 'Run trace'}
          </button>
        </div>
      </div>
    </figure>
  );
}
