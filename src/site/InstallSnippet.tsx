import { Box, Paper, Typography } from '@mui/material';
import { CopyButton } from './CopyButton';

const PEER_DEPENDENCIES = '@mui/material @emotion/react @emotion/styled';
const INSTALL_COMMAND = `npm i ${__PACKAGE_NAME__}`;

interface CommandBoxProps {
  command: string;
  label: string;
  compact?: boolean;
}

function CommandBox({ command, label, compact = false }: CommandBoxProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        width: 'fit-content',
        maxWidth: '100%',
        pl: compact ? 1.5 : 2,
        pr: 0.5,
        py: compact ? 0.25 : 0.5,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: '#181818',
      }}
    >
      <Typography
        component="code"
        sx={{
          fontFamily: 'monospace',
          fontSize: compact ? 12 : 14,
          color: compact ? 'grey.500' : 'grey.300',
          overflowWrap: 'anywhere',
        }}
      >
        {command}
      </Typography>
      <CopyButton text={command} label={label} />
    </Paper>
  );
}

export function InstallSnippet() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1,
        mb: 3,
      }}
    >
      <CommandBox command={INSTALL_COMMAND} label="Copy install command" />
      <CommandBox
        command={`${INSTALL_COMMAND} ${PEER_DEPENDENCIES}`}
        label="Copy install command with peer dependencies"
        compact
      />
    </Box>
  );
}
