import { useState } from 'react';
import { Clipboard, Check, ArrowRight, LogOut, PlusCircle } from '@styled-icons/feather';

import { ModalBase } from '../ModalBase';
import { ModalCloseIconButton } from '@/ui/ModalCloseIconButton';
import { ModalPrimaryButton } from '@/ui/ModalPrimaryButton';

import { useTeam } from '@/contexts/TeamContext';
import { useScrollBlock, useClickOutside, useKey } from '@/hooks';

import {
  Modal,
  Title,
  StatusText,
  Label,
  Input,
  InputContainer,
  SubmitButton,
  ButtonText,
  ShareLinkContainer,
  ShareButton,
  TeamCodeDisplay,
  Divider,
} from './styles';

type Props = {
  onClose: () => void;
};

export function ModalTeamSync({ onClose }: Props) {
  const { teamId, createTeam, joinTeam, leaveTeam } = useTeam();
  const [inputCode, setInputCode] = useState('');
  const [copied, setCopied] = useState(false);

  useScrollBlock(true);
  useKey('Escape', onClose);

  const modalRef = useClickOutside(onClose);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      joinTeam(inputCode.trim().toUpperCase());
      setInputCode('');
    }
  };

  const handleCopyLink = () => {
    if (!teamId) return;
    const shareableUrl = `${window.location.origin}?team=${teamId}`;
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ModalBase>
      <Modal ref={modalRef}>
        <ModalCloseIconButton onClick={onClose} />

        <Title>Team Sync</Title>

        <StatusText>
          Status: {teamId ? (
            <span style={{ color: '#4cd137', fontWeight: 'bold' }}>Synced ({teamId})</span>
          ) : (
            <span style={{ color: '#95a5a6', fontWeight: 'bold' }}>Solo Mode (Offline)</span>
          )}
        </StatusText>

        <Divider />

        {!teamId ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
            <div>
              <Label>Create a Private Room</Label>
              <ModalPrimaryButton size="lg" onClick={createTeam} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <PlusCircle size={20} />
                <ButtonText>Create Team</ButtonText>
              </ModalPrimaryButton>
            </div>

            <Divider />

            <form onSubmit={handleJoin}>
              <Label>Join an Existing Room</Label>
              <InputContainer>
                <Input
                  type="text"
                  placeholder="Enter Room Code (e.g. UARO-XXXX)"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                />
                <SubmitButton type="submit" disabled={!inputCode.trim()}>
                  <ArrowRight size={20} />
                </SubmitButton>
              </InputContainer>
            </form>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
            <div>
              <Label>Your Room Code</Label>
              <TeamCodeDisplay>{teamId}</TeamCodeDisplay>
            </div>

            <ShareLinkContainer>
              <Label>Share with your friends (4-5 players)</Label>
              <ShareButton onClick={handleCopyLink}>
                {copied ? (
                  <>
                    <Check size={18} style={{ marginRight: '6px' }} />
                    Link Copied!
                  </>
                ) : (
                  <>
                    <Clipboard size={18} style={{ marginRight: '6px' }} />
                    Copy Shareable Link
                  </>
                )}
              </ShareButton>
            </ShareLinkContainer>

            <Divider />

            <ModalPrimaryButton
              size="lg"
              onClick={leaveTeam}
              style={{
                backgroundColor: 'var(--mvpCard_controls_delete)',
                borderColor: 'var(--mvpCard_controls_delete)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <LogOut size={20} />
              <ButtonText>Leave Team Room</ButtonText>
            </ModalPrimaryButton>
          </div>
        )}
      </Modal>
    </ModalBase>
  );
}
