import { AnimatedAgentMark } from '../../src/icons/AnimatedAgentMark';
import { ImprovinMark, ImprovinWordmark } from '../../src/icons/logo';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Icons', height: 260, subtitle: "The Agent's mark and Improvin's marks, in their text's colour" };

export default function MarksDemo() {
  return (
    <Demo>
      <Variant label="The Agent (oO): AnimatedAgentMark">
        <AnimatedAgentMark className="h-10 text-brand-primary" />
      </Variant>
      <Variant label="Improvin' logo: ImprovinWordmark">
        <ImprovinWordmark className="h-6 text-primary" />
      </Variant>
      <Variant label="Improvin' favicon: ImprovinMark (°O)">
        <ImprovinMark className="h-6 text-primary" />
      </Variant>
    </Demo>
  );
}
