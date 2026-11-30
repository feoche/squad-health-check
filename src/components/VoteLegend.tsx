import { Category, VoteMode } from '../types';
import ColorCards from './ColorCards';
import ScaleCards from './ScaleCards';

/** What the votes mean: the health colours (orange too with `withOrange`), or the two ends of the 1–9 scale */
function VoteLegend({
  mode,
  category,
  large = false,
  withOrange = false,
}: {
  mode: VoteMode;
  category?: Category;
  large?: boolean;
  withOrange?: boolean;
}) {
  return mode === 'range' ? (
    <ScaleCards category={category} large={large} />
  ) : (
    <ColorCards category={category} large={large} withOrange={withOrange} />
  );
}

export default VoteLegend;
