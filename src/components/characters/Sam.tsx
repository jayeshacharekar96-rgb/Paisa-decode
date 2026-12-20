import React from 'react';
import {
  CartoonCharacter,
  type CartoonCharacterProps,
} from './CartoonCharacter';

export type SamProps = Omit<CartoonCharacterProps, 'shirtColor'> & {
  shirtColor?: string;
};

/**
 * Sam: 2D SVG cartoon character wearing a green shirt, defaulting to a relaxed look with a wink.
 */
export const Sam: React.FC<SamProps> = ({
  shirtColor = '#43A047',
  hairColor = '#5D4037',
  mood = 'relaxed',
  wink = true,
  label = 'Sam',
  ...rest
}) => {
  return (
    <CartoonCharacter
      shirtColor={shirtColor}
      hairColor={hairColor}
      mood={mood}
      wink={wink}
      label={label}
      {...rest}
    />
  );
};
