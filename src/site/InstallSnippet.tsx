import { Paper, Typography } from '@mui/material';
import { CopyButton } from './CopyButton';

const INSTALL_COMMAND = `npm i ${__PACKAGE_NAME__}`;

export function InstallSnippet() {
  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        width: 'fit-content',
        mx: 'auto',
        mb: 3,
        pl: 2,
        pr: 0.5,
        py: 0.5,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: '#181818',
      }}
    >
      <Typography
        component="code"
        sx={{ fontFamily: 'monospace', fontSize: 14, color: 'grey.300' }}
      >
        {INSTALL_COMMAND}
      </Typography>
      <CopyButton text={INSTALL_COMMAND} label="Copy install command" />
    </Paper>
  );
}
