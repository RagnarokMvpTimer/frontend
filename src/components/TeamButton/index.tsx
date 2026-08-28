import { useState } from 'react';
import { Users } from '@styled-icons/feather';

import { useTeam } from '@/contexts/TeamContext';
import { ModalTeamSync } from '@/modals/ModalTeamSync';
import { Container, Badge } from './styles';

export function TeamButton() {
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const { teamId } = useTeam();

  return (
    <>
      <Container onClick={() => setIsTeamModalOpen(true)}>
        <Users title="Team Sync" />
        {!!teamId && <Badge title={`Connected to room: ${teamId}`} />}
      </Container>

      {isTeamModalOpen && (
        <ModalTeamSync onClose={() => setIsTeamModalOpen(false)} />
      )}
    </>
  );
}
