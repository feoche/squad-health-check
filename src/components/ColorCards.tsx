import { Badge, BADGE_SIZE, Card, CARD_STATUS, type CardStatus, Text, TEXT_PRESET } from '@ovhcloud/ods-react';
import { Category } from '../types';
import { COLOR_OPTIONS_WORST_FIRST, colorDescription } from './voteOptions';
import { t } from '../lib/i18n';

const CARD_COLORS: Record<'green' | 'red', CardStatus> = {
  green: CARD_STATUS.success,
  red: CARD_STATUS.critical,
};

/**
 * The two extreme health colours, red then green like the colour choices, described for a category or, without one, in general terms;
 * orange has no description, so the discussion stays on the extremes.
 * `large` sizes them for the shared screen, where they are what the voters read.
 */
function ColorCards({
  category,
  large = false,
}: {
  category?: Category;
  large?: boolean;
}) {
  const options = COLOR_OPTIONS_WORST_FIRST.filter((o): o is typeof o & { value: 'green' | 'red' } => o.value !== 'orange');
  return (
    <div className={`grid-2 color-cards${large ? ' color-cards--large' : ''}`}>
      {options.map((option) => (
        <Card
          key={option.value}
          className={`card-body card-compact color-cards__card color-cards__card--${option.value}`}
          status={CARD_COLORS[option.value]}
        >
          <Badge
            className="self-start color-cards__badge"
            status={option.badge}
            size={large ? BADGE_SIZE.lg : BADGE_SIZE.md}
          >
            {option.label}
          </Badge>
          <Text preset={TEXT_PRESET.paragraph} className="color-cards__text">
            {category ? colorDescription(category, option) : t.colorFallbacks[option.value]}
          </Text>
        </Card>
      ))}
    </div>
  );
}

export default ColorCards;
