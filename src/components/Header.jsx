import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material'

function Header({ title, navItems = [], ctaLabel = 'Get started', onCtaClick }) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(90deg, #f8fafc 0%, #e2e8f0 100%)',
        color: '#0f172a',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.5 }}>
          {title}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
          {navItems.map((item) => (
            <Button key={item} color="inherit" size="small">
              {item}
            </Button>
          ))}
          <Button
            variant="contained"
            onClick={onCtaClick}
            sx={{ textTransform: 'none', borderRadius: 999 }}
          >
            {ctaLabel}
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}

export default Header
