import { styled } from '@linaria/react';

export const Modal = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  max-width: 440px;
  padding: 40px;
  border-radius: 16px;
  background-color: var(--modal_bg);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

  @media (max-width: 480px) {
    padding: 30px 20px;
    margin: 0 10px;
  }
`;

export const Title = styled.h2`
  font-size: 2.8rem;
  font-weight: 700;
  color: var(--modal_hl);
  margin-bottom: 10px;
`;

export const StatusText = styled.p`
  font-size: 1.6rem;
  color: var(--modal_text);
  margin-bottom: 20px;
`;

export const Label = styled.label`
  display: block;
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--modal_text);
  margin-bottom: 8px;
  opacity: 0.8;
`;

export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  background-color: var(--filterSearch_bg);
  border: 1.5px solid var(--filterSearch_border);
  border-radius: 8px;
  padding: 4px 8px;
  gap: 8px;

  &:focus-within {
    border-color: var(--filterSearch_border_focus);
  }
`;

export const Input = styled.input`
  flex: 1;
  background: none;
  border: 0;
  padding: 8px;
  font-size: 1.6rem;
  color: var(--filterSearch_text);
  text-transform: uppercase;

  &::placeholder {
    text-transform: none;
    opacity: 0.5;
  }
`;

export const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background-color: var(--modal_button);
  color: white;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const ButtonText = styled.span`
  font-size: 1.8rem;
  font-weight: 600;
`;

export const TeamCodeDisplay = styled.div`
  font-size: 3.2rem;
  font-weight: 800;
  letter-spacing: 2px;
  color: var(--modal_name);
  text-align: center;
  padding: 16px;
  background-color: var(--secondary);
  border-radius: 8px;
  border: 2px dashed var(--primary);
  margin-bottom: 8px;
`;

export const ShareLinkContainer = styled.div`
  width: 100%;
`;

export const ShareButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 12px;
  background-color: transparent;
  border: 2px solid var(--modal_changeMap_border);
  border-radius: 8px;
  color: var(--modal_changeMap_text);
  font-size: 1.6rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: var(--pulse_color);
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: var(--pulse_color);
  margin: 15px 0;
`;
