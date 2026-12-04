import { GitHub as GitHubIcon } from '@mui/icons-material';
import { Box, Button, IconButton, Typography } from '@mui/material';

const AUTHOR_URL = 'https://radomir.dev/';
const RELEASE_URL = `${__REPO_URL__}/releases/tag/v${__APP_VERSION__}`;
const NPM_URL = `https://www.npmjs.com/package/${__PACKAGE_NAME__}`;

const WATERMARK_SX = {
  fontSize: 11,
  fontFamily: 'monospace',
  letterSpacing: '0.04em',
  color: 'text.disabled',
  textDecoration: 'none',
  '&:hover': { color: 'text.secondary', textDecoration: 'underline' },
} as const;

export function RepoLink() {
  return (
    <IconButton
      component="a"
      href={__REPO_URL__}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Source on GitHub"
      title="Source on GitHub"
      color="inherit"
      size="small"
      sx={{ ml: 0.5 }}
    >
      <GitHubIcon fontSize="small" />
    </IconButton>
  );
}

export function NpmLink() {
  return (
    <Button
      component="a"
      href={NPM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${__PACKAGE_NAME__} on npm`}
      title="Package on npm"
      color="inherit"
      size="small"
      sx={{
        fontFamily: 'monospace',
        fontWeight: 700,
        textTransform: 'none',
        minWidth: 0,
        px: 1,
        ml: 0.5,
      }}
    >
      npm
    </Button>
  );
}

export function AuthorBadge() {
  return (
    <Typography
      component="a"
      href={AUTHOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Author: radomir.dev"
      sx={WATERMARK_SX}
    >
      author: radomir.dev
    </Typography>
  );
}

export function VersionBadge() {
  return (
    <Typography
      component="a"
      href={RELEASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`v${__APP_VERSION__} release on GitHub`}
      title={`v${__APP_VERSION__} release`}
      sx={WATERMARK_SX}
    >
      v{__APP_VERSION__}
    </Typography>
  );
}

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        px: 3,
        py: 2,
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <VersionBadge />
      <AuthorBadge />
    </Box>
  );
}
