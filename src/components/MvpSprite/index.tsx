import { useState, useEffect } from 'react';
import { getMvpSprite, getAnimatedMvpSprite } from '@/utils';
import { Sprite } from './styles';

type MvpSpriteProps = {
  id: number;
  name: string;
  animated?: boolean;
};

const BIO3_IDS = [1646, 1647, 1648, 1649, 1650, 1651];
const BIO4_IDS = [2240, 2241, 2242, 2243, 2244, 2245, 2246];

export function MvpSprite({ id, name, animated }: MvpSpriteProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [opacity, setOpacity] = useState(1);

  const isBio3 = id === 1646;
  const isBio4 = id === 2240;
  const isCycle = isBio3 || isBio4;

  const cycleIds = isBio3 ? BIO3_IDS : BIO4_IDS;

  useEffect(() => {
    if (!isCycle) return;

    const interval = setInterval(() => {
      // 1. Slide out the old one to the left and fade out
      setOffset(-30);
      setOpacity(0);

      setTimeout(() => {
        // 2. Change the index and snap the new image to the right (offset: 30) instantly
        setCurrentIndex((prev) => (prev + 1) % cycleIds.length);
        setOffset(30);
        setOpacity(0);

        // 3. Slide the new image in from the right to the center (offset: 0) and fade in
        setTimeout(() => {
          setOffset(0);
          setOpacity(1);
        }, 50);
      }, 300); // 300ms matches the transition duration
    }, 4000);

    return () => clearInterval(interval);
  }, [isCycle, cycleIds]);

  const activeId = isCycle ? cycleIds[currentIndex] : id;

  const transitionStyle = offset === 30
    ? 'none'
    : 'transform 0.3s ease-in-out, opacity 0.3s ease-in-out';

  return (
    <Sprite
      src={animated ? getAnimatedMvpSprite(activeId) : getMvpSprite(activeId)}
      alt={name}
      isAnimated={animated}
      loading='lazy'
      style={{
        transition: transitionStyle,
        transform: `translateX(${offset}px)`,
        opacity: opacity,
      }}
    />
  );
}
