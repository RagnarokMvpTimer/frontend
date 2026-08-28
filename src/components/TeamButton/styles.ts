import { styled } from '@linaria/react';

export const Container = styled.div`
  position: relative;
  cursor: pointer;

  > svg {
    width: 24px;
    height: 24px;
    stroke-width: 2px;
    color: white;
  }

  &:hover {
    opacity: 0.8;
  }
`;

export const Badge = styled.div`
  position: absolute;
  top: -2px;
  right: -2px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #4cd137;
  border: 1.5px solid var(--primary);
`;
