import React from 'react';
import {
  CartoonCharacter,
  type CartoonCharacterProps,
} from './CartoonCharacter';

export type MikeProps = Omit<CartoonCharacterProps, 'shirtColor'> & {
  shirtColor?: string;
};

/**
 * Mike: 2D SVG cartoon character wearing a red shirt, defaulting to a stressed look.
 */
export const Mike: React.FC<MikeProps> = ({
  shirtColor = '#E53935',
  hairColor = '#2C1B18',
  mood = 'stressed',
  label = 'Mike',
  ...rest
}) => {
  return (
    <CartoonCharacter
      shirtColor={shirtColor}
      hairColor={hairColor}
      mood={mood}
      label={label}
      {...rest}
    />
  );
};
