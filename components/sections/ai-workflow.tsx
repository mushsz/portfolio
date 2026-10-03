import { Section } from "@/components/ui/section";
import { WorkflowStepper } from "./workflow-stepper";

export function AiWorkflow() {
  return (
    <Section
      id="workflow"
      title="AI is part of my development workflow."
      intro="I leverage AI to accelerate development, explore solutions, generate boilerplate, debug issues, improve documentation and iterate faster — while maintaining control over architecture, code quality and technical decisions."
    >
      <WorkflowStepper />
    </Section>
  );
}
