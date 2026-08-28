import { styled } from '@linaria/react';

export const Container = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  flex: 1;
  padding-bottom: 30px;
  background-color: var(--secondary);
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 10px 0;
  gap: 15px;
`;

export const SectionTitle = styled.span`
  font-weight: bold;
  color: var(--text);
`;

export const MvpsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  grid-gap: 1.5rem;
  width: 100%;
  max-width: 1600px;
  padding: 0 24px;
  justify-content: center;
  justify-items: center;
`;
