import { useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material'

const defaultValues = {
  name: '',
  email: '',
  service: 'UI Review',
  details: '',
}

function Form({
  heading = 'Start a project',
  subheading = 'Tell us about your idea and we will respond within 24 hours.',
  submitLabel = 'Send request',
  onSubmit,
}) {
  const [values, setValues] = useState(defaultValues)

  const handleChange = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (onSubmit) {
      onSubmit(values)
    }
    setValues(defaultValues)
  }

  return (
    <Card elevation={0} sx={{ border: '1px solid #e2e8f0' }}>
      <CardHeader title={heading} subheader={subheading} />
      <CardContent>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Full name"
              value={values.name}
              onChange={handleChange('name')}
              required
              fullWidth
            />
            <TextField
              label="Email"
              type="email"
              value={values.email}
              onChange={handleChange('email')}
              required
              fullWidth
            />
            <TextField
              select
              label="Service"
              value={values.service}
              onChange={handleChange('service')}
              fullWidth
            >
              {['UI Review', 'Landing Page', 'Design System', 'Prototype'].map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Project details"
              value={values.details}
              onChange={handleChange('details')}
              multiline
              minRows={3}
              fullWidth
            />
            <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
              {submitLabel}
            </Button>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Form
