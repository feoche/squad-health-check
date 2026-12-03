import { Badge, BADGE_SIZE, Card, CARD_STATUS, type CardStatus, Text, TEXT_PRESET } from '@ovhcloud/ods-react';
import { Category, VoteColor } from '../types';
import { COLOR_BADGE_EMPHASIS, COLOR_OPTIONS_WORST_FIRST, colorDescription } from './voteOptions';
import { t } from '../lib/i18n';

const CARD_COLORS: Record<VoteColor, CardStatus> = {
  green: CARD_STATUS.success,
  orange: CARD_STATUS.warning,
  red: CARD_STATUS.critical,
};

/**
 * The two extreme health colours, red then green like the colour choices, described for a category or, without one, in general terms;
 * orange has no category description, so the discussion stays on the extremes. `withOrange` adds it, in general terms,
 * between them, to present all three colours (introduction).
 * `large` sizes them for the shared screen, where they are what the voters read.
 */
function ColorCards({
  category,
  large = false,
  withOrange = false,
}: {
  category?: Category;
  large?: boolean;
  withOrange?: boolean;
}) {
  const options = COLOR_OPTIONS_WORST_FIRST.filter((o) => withOrange || o.value !== 'orange');
  const description = (option: (typeof options)[number]) =>
    option.value === 'orange' || !category
      ? t.colorFallbacks[option.value]
      : colorDescription(category, option as typeof option & { value: 'green' | 'red' });
  return (
    <div className={`${withOrange ? 'grid-3' : 'grid-2'} color-cards${large ? ' color-cards--large' : ''}`}>
      {options.map((option) => (
        <Card
          key={option.value}
          className={`card-body card-compact color-cards__card color-cards__card--${option.value}`}
          status={CARD_COLORS[option.value]}
        >
          <Badge
            className="self-start color-cards__badge"
            status={option.badge}
            emphasis={COLOR_BADGE_EMPHASIS}
            size={large ? BADGE_SIZE.lg : BADGE_SIZE.md}
          >
            {option.label}
          </Badge>
          <Text preset={TEXT_PRESET.paragraph} className="color-cards__text">
            {description(option)}
          </Text>
        </Card>
      ))}
    </div>
  );
}

export default ColorCards;
