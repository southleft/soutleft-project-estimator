import React, { useState, useRef, useEffect } from 'react';
import { ProjectContext } from '../types/project';
import { Plus, Minus, HelpCircle, RefreshCw, ChevronDown } from 'lucide-react';

type ProjectContextFormProps = {
  context: ProjectContext;
  onChange: (context: ProjectContext) => void;
};

const Tooltip: React.FC<{ text: string }> = ({ text }) => {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState<string>('bottom-[calc(100%+8px)]');

  useEffect(() => {
    const tooltip = tooltipRef.current;
    if (!tooltip) return;

    const updatePosition = () => {
      const tooltipRect = tooltip.getBoundingClientRect();
      const parentRect = tooltip.parentElement?.getBoundingClientRect();

      if (!parentRect) return;

      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;

      // Calculate available space in each direction
      const spaceAbove = parentRect.top;
      const spaceBelow = viewportHeight - parentRect.bottom;
      const spaceLeft = parentRect.left;
      const spaceRight = viewportWidth - parentRect.right;

      let newPosition = '';

      // Decide vertical position
      if (spaceAbove >= tooltipRect.height || spaceAbove > spaceBelow) {
        newPosition = 'bottom-[calc(100%+8px)]';
      } else {
        newPosition = 'top-[calc(100%+8px)]';
      }

      // Add horizontal position
      if (spaceLeft < tooltipRect.width / 2) {
        newPosition += ' left-0 translate-x-0';
      } else if (spaceRight < tooltipRect.width / 2) {
        newPosition += ' right-0 translate-x-0';
      } else {
        newPosition += ' left-1/2 -translate-x-1/2';
      }

      setTooltipPosition(newPosition);
    };

    // Initial position check
    updatePosition();

    // Add event listeners
    window.addEventListener('scroll', updatePosition);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  return (
    <div
      ref={tooltipRef}
      className={`tooltip absolute z-[9999] w-[280px] p-3 text-sm bg-[#f3f1eb] text-[#333] border border-accent/20 rounded-lg shadow-lg whitespace-normal ${tooltipPosition}`}
    >
      {text}
    </div>
  );
};

const LabelWithTooltip: React.FC<{ label: string; tooltip: string }> = ({ label, tooltip }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm font-medium text-[#a49981]">{label}</span>
      <div className="relative inline-block">
        <button
          type="button"
          onClick={() => setShowTooltip(!showTooltip)}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="p-1 text-text/50 hover:text-accent focus:outline-none transition-colors"
          aria-label="More information"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
        {showTooltip && <Tooltip text={tooltip} />}
      </div>
    </div>
  );
};

// Add styles for the custom select
const selectWrapperStyle = `
  .select-wrapper {
    position: relative;
    display: inline-block;
    width: 100%;
    z-index: 0;
  }

  .select-wrapper select {
    appearance: none;
    padding: 0.5rem 2.5rem 0.5rem 0.75rem;
    width: 100%;
    border: 1px solid rgba(164, 153, 129, 0.2);
    border-radius: 0.5rem;
  }

  .select-wrapper .chevron-icon {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: #a49981;
    width: 1.25rem;
    height: 1.25rem;
  }

  .project-details label {
    display: flex;
    align-items: center;
    position: static;
    pointer-events: auto;
    margin: 0;
    z-index: 0;
    opacity: 1;
  }

  .project-details label span {
    transform: none;
  }

  .project-details .tooltip {
    z-index: 9999;
  }

  h2 {
    font-size: var(--font-size-h2);
  }

  .o-link, a {
    color: var(--color-primary);
  }

  textarea {
    color: var(--theme-text-color);
    font-family: var(--font-family-primary);
    font-size: var(--font-size-md);
    line-height: 1.5;
    padding: calc(var(--space)* .75) calc(var(--space)* 1) calc(var(--space)* .6);
  }
`;

const ProjectContextForm: React.FC<ProjectContextFormProps> = ({ context, onChange }) => {
  const [description, setDescription] = useState(context.description);
  const [showSystemIntegrationTooltip, setShowSystemIntegrationTooltip] = useState(false);
  const [showContentMigrationTooltip, setShowContentMigrationTooltip] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const { name, value, type } = e.target;
    onChange({
      ...context,
      [type === 'checkbox' ? name : e.target.id]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleRefreshEstimate = () => {
    onChange({
      ...context,
      description: description,
    });
  };

  return (
    <>
      <style>{selectWrapperStyle}</style>
      <div className="project-details space-y-6">
        <div className="space-y-2">
          <LabelWithTooltip
            label="Tell us about your project"
            tooltip="Share your project vision and requirements to help us understand your needs better."
          />
          <textarea
            id="description"
            name="description"
            value={context.description}
            onChange={handleChange}
            className="w-full bg-[#333] rounded-md border-0 px-4 py-3 text-sm text-text placeholder:text-text/50"
            placeholder="Share your project vision and requirements..."
            rows={4}
          />
        </div>

        <div>
          <LabelWithTooltip
            label="Project Complexity"
            tooltip="Evaluate your project's complexity for a tailored solution, from simple to intricate systems."
          />
          <input
            type="range"
            min="1"
            max="10"
            value={context.complexity}
            onChange={(e) => onChange({ ...context, complexity: parseInt(e.target.value) })}
            className="mt-2 w-full h-2 bg-accent/20 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm text-text/70 mt-1">
            <span>Simple</span>
            <span>Complex</span>
          </div>
        </div>

        <div>
          <LabelWithTooltip
            label="Timeline Priority"
            tooltip="Outline your timeline priorities to keep your project on track, whether urgent or flexible."
          />
          <div className="select-wrapper mt-2">
            <select
              id="timeline"
              name="timeline"
              value={context.timeline}
              onChange={handleChange}
              className="bg-[#333]"
            >
              <option value="Urgent">Urgent (ASAP)</option>
              <option value="Normal">Normal (1-3 months)</option>
              <option value="Flexible">Flexible (3+ months)</option>
            </select>
            <ChevronDown className="chevron-icon" />
          </div>
        </div>

        <div>
          <div className="flex items-center">
            <label>
              <input
                type="checkbox"
                name="contentMigration"
                checked={context.contentMigration}
                onChange={handleChange}
                className="rounded border-accent/20 bg-background text-accent focus:ring-accent"
              />
              <div className="flex items-center">
                <span className="text-sm font-medium text-[#a49981]">Content migration required</span>
                <div className="relative inline-block ml-2">
                  <button
                    type="button"
                    onClick={() => setShowContentMigrationTooltip(!showContentMigrationTooltip)}
                    onMouseEnter={() => setShowContentMigrationTooltip(true)}
                    onMouseLeave={() => setShowContentMigrationTooltip(false)}
                    className="p-1 text-text/50 hover:text-accent focus:outline-none transition-colors"
                    aria-label="More information"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                  {showContentMigrationTooltip && (
                    <Tooltip text="Indicate if your project requires migrating existing content from another platform or system. This helps us plan for data transfer and content restructuring." />
                  )}
                </div>
              </div>
            </label>
          </div>

          {context.contentMigration && (
            <div className="mt-4">
              <LabelWithTooltip
                label="Content Volume"
                tooltip="Estimate the amount of content (pages, posts, media) that needs to be migrated."
              />
              <div className="select-wrapper mt-2">
                <select
                  id="contentVolume"
                  name="contentVolume"
                  value={context.contentVolume}
                  onChange={handleChange}
                  className="bg-[#333]"
                >
                  <option value="Small">Small (10-50 items)</option>
                  <option value="Medium">Medium (50-500 items)</option>
                  <option value="Large">Large (500+ items)</option>
                </select>
                <ChevronDown className="chevron-icon" />
              </div>
            </div>
          )}
        </div>

        <div>
          <LabelWithTooltip
            label="API Integrations"
            tooltip="Specify the number of API integrations needed for seamless connectivity and enhanced functionality."
          />
          <div className="mt-2 flex items-center space-x-4">
            <button
              onClick={() => onChange({ ...context, apiIntegrations: Math.max(0, context.apiIntegrations - 1) })}
              className="p-2 rounded-md bg-accent/10 text-accent hover:bg-accent/20"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-lg font-medium w-8 text-center text-text">
              {context.apiIntegrations}
            </span>
            <button
              onClick={() => onChange({ ...context, apiIntegrations: context.apiIntegrations + 1 })}
              className="p-2 rounded-md bg-accent/10 text-accent hover:bg-accent/20"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center">
            <label>
              <input
                type="checkbox"
                name="systemIntegration"
                checked={context.systemIntegration}
                onChange={handleChange}
                className="rounded border-accent/20 bg-background text-accent focus:ring-accent"
              />
              <div className="flex items-center">
                <span className="text-sm font-medium text-[#a49981]">Integration with existing systems required</span>
                <div className="relative inline-block ml-2">
                  <button
                    type="button"
                    onClick={() => setShowSystemIntegrationTooltip(!showSystemIntegrationTooltip)}
                    onMouseEnter={() => setShowSystemIntegrationTooltip(true)}
                    onMouseLeave={() => setShowSystemIntegrationTooltip(false)}
                    className="p-1 text-text/50 hover:text-accent focus:outline-none transition-colors"
                    aria-label="More information"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                  {showSystemIntegrationTooltip && (
                    <Tooltip text="Indicate if integration with existing systems is required, ensuring compatibility and efficiency." />
                  )}
                </div>
              </div>
            </label>
          </div>
        </div>

        <div>
          <LabelWithTooltip
            label="Development Team Size"
            tooltip="Choose the ideal team size to match your project scope and delivery targets."
          />
          <div className="select-wrapper mt-2">
            <select
              id="teamSize"
              name="teamSize"
              value={context.teamSize}
              onChange={handleChange}
              className="bg-[#333]"
            >
              <option value="Small">Small (1-3 developers)</option>
              <option value="Medium">Medium (4-7 developers)</option>
              <option value="Large">Large (8+ developers)</option>
            </select>
            <ChevronDown className="chevron-icon" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectContextForm;
