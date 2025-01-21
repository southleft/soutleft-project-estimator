import React, { useState, useEffect } from 'react';
import { EstimateResult as EstimateResultType, ProjectSubmission, Service } from '../types/project';
import { Clock, DollarSign, BarChart2, Lightbulb, ChevronUp, ChevronDown } from 'lucide-react';
import ContactFormModal from './ContactFormModal';

type EstimateResultProps = {
  result: EstimateResultType | null;
  selectedServices: Service[];
  projectContext: ProjectSubmission['projectContext'];
  isLoading?: boolean;
};

const EstimateResult: React.FC<EstimateResultProps> = ({
  result,
  selectedServices,
  projectContext,
  isLoading = false,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Open drawer when loading starts or when result changes
  useEffect(() => {
    if (isLoading || result) {
      setIsDrawerOpen(true);
    }
  }, [isLoading, result]);

  if (!isLoading && !result) return null;

  return (
    <>
      {/* Semi-transparent overlay when drawer is open */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setIsDrawerOpen(false)} />
      )}

      {/* Drawer Container - Fixed to Viewport */}
      <div className="fixed inset-x-0 bottom-0 z-50 overflow-hidden" style={{ height: 'calc(50vh + 2.5rem)' }}>
        {/* Drawer Panel - Slides Up/Down */}
        <div
          className={`absolute inset-x-0 bottom-0 transform transition-transform duration-300 ease-in-out ${
            isDrawerOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          {/* Tab Handle - Negative Indent */}
          <div
            className="absolute -top-10 left-1/2 -translate-x-1/2 bg-background border border-accent/20 rounded-t-lg px-6 py-2 flex items-center gap-2 hover:bg-background/80 transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsDrawerOpen(!isDrawerOpen);
            }}
          >
            <span className="text-sm font-medium text-[#a49981]">Estimate Details</span>
            {isDrawerOpen ? <ChevronDown className="w-4 h-4 text-accent" /> : <ChevronUp className="w-4 h-4 text-accent" />}
          </div>

          {/* Drawer Content */}
          <div className="bg-background border-t border-accent/20 h-[50vh] overflow-hidden">
            <div className="h-full overflow-y-auto">
              {isLoading ? (
                <div className="h-full flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
                </div>
              ) : result && (
                <div className="container mx-auto max-w-7xl px-4 py-6 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-background/50 border border-accent/20 p-6 rounded-lg hover:shadow-glow transition-all duration-300">
                      <div className="flex items-start space-x-2 mb-2">
                        <Clock className="w-6 h-6 text-accent" />
                        <h3 className="font-semibold text-lg text-[#a49981]">Timeline</h3>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-text">{result.timelineRange.split(' (')[0]}</p>
                        <p className="text-xs text-text/60 mt-1">{result.timelineRange.split(' (')[1]?.replace(')', '')}</p>
                      </div>
                    </div>

                    <div className="bg-background/50 border border-accent/20 p-6 rounded-lg hover:shadow-glow transition-all duration-300">
                      <div className="flex items-start space-x-2 mb-2">
                        <DollarSign className="w-6 h-6 text-accent" />
                        <h3 className="font-semibold text-lg text-[#a49981]">Investment</h3>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-text">{result.investmentRange.split(' (')[0]}</p>
                        <p className="text-xs text-text/60 mt-1">{result.investmentRange.split(' (')[1]?.replace(')', '')}</p>
                      </div>
                    </div>

                    <div className="bg-background/50 border border-accent/20 p-6 rounded-lg hover:shadow-glow transition-all duration-300">
                      <div className="flex items-start space-x-2 mb-2">
                        <BarChart2 className="w-6 h-6 text-accent" />
                        <h3 className="font-semibold text-lg text-[#a49981]">Level of Effort</h3>
                      </div>
                      <p className="text-2xl font-bold text-text">{result.levelOfEffort}/10</p>
                    </div>
                  </div>

                  {result.aiInsight && (
                    <div className="bg-accent/10 border border-accent/20 p-6 rounded-lg hover:shadow-glow transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 bg-accent/20 rounded-lg flex-shrink-0">
                          <Lightbulb className="w-6 h-6 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-lg mb-4 text-[#a49981]">Southleft AI Insights</h3>
                          <div className="space-y-4 text-text/80">
                            <div>
                              <p className="font-medium">1. PROJECT OVERVIEW:</p>
                              <p className="mt-2">{result.aiInsight.overview}</p>
                            </div>
                            <div>
                              <p className="font-medium">2. TECHNICAL CONSIDERATIONS:</p>
                              <p className="mt-2">{result.aiInsight.technical}</p>
                            </div>
                            <div>
                              <p className="font-medium">3. STRATEGIC RECOMMENDATIONS:</p>
                              <p className="mt-2">{result.aiInsight.strategic}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col items-center">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="o-button"
                    >
                      <span data-text="Book a Meeting to Discuss Your Estimate">Book a Meeting to Discuss Your Estimate</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectData={{
          selectedServices,
          projectContext,
          estimateResult: result,
        }}
      />
    </>
  );
};

export default EstimateResult;
