import { useState } from 'react'
import {
  Alert,
  Box,
  Container,
  CssBaseline,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import Header from './components/Header'
import Form from './components/Form'
import FeatureCard from './components/Card'

const navItems = ['Services', 'Work', 'Team', 'Contact']

const featureCards = [
  {
    title: 'UX Audit',
    description: 'Spot usability gaps and prioritize the fixes that move metrics.',
    tags: ['Research', 'Heatmaps', 'Insights'],
    actionLabel: 'See report',
  },
  {
    title: 'Landing Page',
    description: 'Build a conversion-ready page with fast iteration and testing.',
    tags: ['A/B tests', 'Copy', 'Motion'],
    actionLabel: 'View layout',
  },
  {
    title: 'Design System',
    description: 'Unify product UI with reusable tokens and accessible components.',
    tags: ['Tokens', 'Components', 'Docs'],
    actionLabel: 'Open kit',
  },
]

function App() {
  const [submission, setSubmission] = useState(null)

  const handleSubmit = (values) => {
    setSubmission(values)
  }

  const handleCtaClick = () => {
    const target = document.getElementById('contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <CssBaseline />
      <Header title="Studio" navItems={navItems} ctaLabel="Start a project" onCtaClick={handleCtaClick} />
      <Box
        sx={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 60%, #fef3c7 100%)',
        }}
      >
        <Container sx={{ py: { xs: 6, md: 8 } }}>
          <Stack spacing={3} sx={{ maxWidth: 600 }}>
            <Typography variant="overline" sx={{ color: '#64748b', letterSpacing: 2 }}>
              Product design partners
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0f172a' }}>
              Build digital experiences that feel crafted, not templated.
            </Typography>
            <Typography variant="body1" sx={{ color: '#334155' }}>
              We help early teams ship polished interfaces with a tight feedback loop,
              focused on measurable outcomes.
            </Typography>
            {submission && (
              <Alert severity="success">
                Thanks, {submission.name}! We will reach out to {submission.email}.
              </Alert>
            )}
          </Stack>
        </Container>
      </Box>
      <Container sx={{ py: { xs: 5, md: 7 } }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a' }}>
          What we deliver
        </Typography>
        <Typography variant="body2" sx={{ color: '#64748b', mt: 1, maxWidth: 520 }}>
          A balanced mix of research, layout, and UI polish that scales with your roadmap.
        </Typography>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {featureCards.map((card) => (
            <Grid item xs={12} md={4} key={card.title}>
              <FeatureCard
                title={card.title}
                description={card.description}
                tags={card.tags}
                actionLabel={card.actionLabel}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
      <Container id="contact" sx={{ pb: { xs: 6, md: 8 } }}>
        <Form onSubmit={handleSubmit} />
      </Container>
      <Box sx={{ background: '#0f172a', color: '#e2e8f0', py: 3 }}>
        <Container>
          <Typography variant="body2">© 2026 Studio.</Typography>
        </Container>
      </Box>
    </>
  )
}

export default App
